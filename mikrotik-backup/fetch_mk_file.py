#!/usr/bin/env python3
"""Descarga un archivo desde un MikroTik vía SFTP usando Paramiko."""

import os
import sys
import paramiko


def main() -> int:
    if len(sys.argv) != 5:
        print(
            "Uso: fetch_mk_file.py <host> <user> <remote_file> <local_path>",
            file=sys.stderr,
        )
        return 2

    host, user, remote_file, local_path = sys.argv[1:5]
    password = os.environ.get("MK_PASSWORD", "")
    port = int(os.environ.get("MK_PORT", "22"))

    client = paramiko.SSHClient()
    # Modo TOFU: valida hosts existentes en known_hosts y acepta nuevos en Day-0
    client.load_system_host_keys()
    client.set_missing_host_key_policy(paramiko.AutoAddPolicy())

    try:
        client.connect(
            hostname=host,
            port=port,
            username=user,
            password=password,
            look_for_keys=False,
            allow_agent=False,
            timeout=30,
            banner_timeout=30,
        )
        with client.open_sftp() as sftp:
            sftp.get(remote_file, local_path)
        os.chmod(local_path, 0o600)
    finally:
        client.close()

    return 0


if __name__ == "__main__":
    raise SystemExit(main())
