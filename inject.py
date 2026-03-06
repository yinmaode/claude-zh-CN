#!/usr/bin/env python3
"""
通过 Chrome DevTools Protocol (CDP) 将翻译脚本注入 Claude Desktop。
仅使用 Python 标准库，无需安装第三方依赖。
"""

import json
import os
import socket
import struct
import sys
import time
from urllib.request import urlopen
from urllib.error import URLError


def ws_connect(host, port, path):
    """建立 WebSocket 连接（最小实现）"""
    sock = socket.socket(socket.AF_INET, socket.SOCK_STREAM)
    sock.settimeout(10)
    sock.connect((host, port))

    # WebSocket 握手
    key = "Y2xhdWRlLXpoLUNO"  # base64 of "claude-zh-CN"
    request = (
        f"GET {path} HTTP/1.1\r\n"
        f"Host: {host}:{port}\r\n"
        f"Upgrade: websocket\r\n"
        f"Connection: Upgrade\r\n"
        f"Sec-WebSocket-Key: {key}\r\n"
        f"Sec-WebSocket-Version: 13\r\n"
        f"\r\n"
    )
    sock.send(request.encode())

    # 读取响应头
    response = b""
    while b"\r\n\r\n" not in response:
        chunk = sock.recv(4096)
        if not chunk:
            raise ConnectionError("WebSocket 握手失败：连接关闭")
        response += chunk

    if b"101" not in response.split(b"\r\n")[0]:
        raise ConnectionError(f"WebSocket 握手失败：{response.split(b'\r\n')[0].decode()}")

    return sock


def ws_send(sock, message):
    """发送 WebSocket 文本帧（客户端必须使用掩码）"""
    payload = message.encode("utf-8")
    frame = bytearray()
    frame.append(0x81)  # FIN + text opcode

    length = len(payload)
    if length < 126:
        frame.append(0x80 | length)
    elif length < 65536:
        frame.append(0x80 | 126)
        frame.extend(struct.pack(">H", length))
    else:
        frame.append(0x80 | 127)
        frame.extend(struct.pack(">Q", length))

    # 掩码（客户端必须）
    mask_key = os.urandom(4)
    frame.extend(mask_key)
    for i in range(length):
        frame.append(payload[i] ^ mask_key[i % 4])

    sock.sendall(bytes(frame))


def ws_recv(sock):
    """接收 WebSocket 帧"""
    # 读取前2字节
    header = b""
    while len(header) < 2:
        header += sock.recv(2 - len(header))

    fin_opcode = header[0]
    mask_length = header[1]
    is_masked = (mask_length & 0x80) != 0
    length = mask_length & 0x7F

    if length == 126:
        data = sock.recv(2)
        length = struct.unpack(">H", data)[0]
    elif length == 127:
        data = sock.recv(8)
        length = struct.unpack(">Q", data)[0]

    if is_masked:
        mask_key = sock.recv(4)

    # 读取 payload
    payload = b""
    while len(payload) < length:
        chunk = sock.recv(min(length - len(payload), 65536))
        if not chunk:
            break
        payload += chunk

    if is_masked:
        payload = bytes(payload[i] ^ mask_key[i % 4] for i in range(len(payload)))

    return payload.decode("utf-8", errors="replace")


def get_ws_target(port, max_retries=30):
    """获取 CDP WebSocket 调试目标 URL"""
    for i in range(max_retries):
        try:
            data = urlopen(f"http://127.0.0.1:{port}/json").read()
            targets = json.loads(data)
            for target in targets:
                if target.get("type") == "page":
                    return target["webSocketDebuggerUrl"]
            # 如果没有 page 类型，取第一个
            if targets:
                return targets[0]["webSocketDebuggerUrl"]
        except (URLError, ConnectionError, OSError):
            pass
        if i < max_retries - 1:
            time.sleep(1)
            if (i + 1) % 5 == 0:
                print(f"  等待 Claude 启动... ({i + 1}s)")

    raise TimeoutError("无法连接到 Claude 调试端口，请确认 Claude 已启动")


def inject(port, js_code):
    """通过 CDP 注入 JavaScript"""
    ws_url = get_ws_target(port)
    print(f"  已找到调试目标")

    # 解析 ws://host:port/path
    url_part = ws_url.replace("ws://", "")
    host_port, path = url_part.split("/", 1)
    host, port_str = host_port.split(":")

    sock = ws_connect(host, int(port_str), "/" + path)
    print(f"  WebSocket 已连接")

    # 发送 Runtime.evaluate 命令
    cmd = json.dumps({
        "id": 1,
        "method": "Runtime.evaluate",
        "params": {
            "expression": js_code,
            "returnByValue": True
        }
    })
    ws_send(sock, cmd)

    # 读取响应
    response = ws_recv(sock)
    result = json.loads(response)

    sock.close()

    if "error" in result:
        raise RuntimeError(f"注入失败：{result['error']}")

    return result


def main():
    port = int(sys.argv[1]) if len(sys.argv) > 1 else 9222

    # 查找翻译脚本
    script_dir = os.path.dirname(os.path.abspath(__file__))
    js_file = os.path.join(script_dir, "translate-claude-ui.js")

    if not os.path.exists(js_file):
        print(f"错误：找不到翻译脚本 {js_file}")
        sys.exit(1)

    with open(js_file, "r", encoding="utf-8") as f:
        js_code = f.read()

    print("正在连接 Claude 调试端口...")
    try:
        result = inject(port, js_code)
        print("翻译脚本注入成功！")
    except TimeoutError as e:
        print(f"超时：{e}")
        sys.exit(1)
    except Exception as e:
        print(f"错误：{e}")
        sys.exit(1)


if __name__ == "__main__":
    main()
