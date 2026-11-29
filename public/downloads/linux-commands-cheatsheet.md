# Linux Commands Cheat Sheet

## Navigation & files

| Command | What it does |
| --- | --- |
| `pwd` | Print working directory |
| `ls -la` | List files, including hidden, with details |
| `cd <dir>` | Change directory (`cd ..` up, `cd ~` home) |
| `mkdir -p <dir>` | Create directory (and parents) |
| `touch <file>` | Create empty file / update timestamp |
| `cp -r <src> <dst>` | Copy (recursive for directories) |
| `mv <src> <dst>` | Move or rename |
| `rm -rf <path>` | Remove recursively (use with care!) |
| `find <dir> -name "<pattern>"` | Find files by name |
| `grep -R "<text>" <dir>` | Search file contents recursively |
| `cat` / `less` / `head` / `tail -f` | View file / paginate / first / last lines + follow |

## Permissions

```bash
chmod 644 file      # rw-r--r--
chmod +x script.sh  # make executable
chown user:group file
```

## Users & system

```bash
whoami            # current user
id                # user + groups
sudo <cmd>        # run as root
systemctl status <svc>
systemctl restart <svc>
journalctl -u <svc> -f
```

## Processes

```bash
ps aux | grep <name>
top               # or htop
kill <pid>        # SIGTERM
kill -9 <pid>     # SIGKILL
```

## Networking

```bash
ip addr           # interfaces + IPs
ping <host>
ss -tulpn         # listening ports
curl -I <url>     # HTTP headers
dig <domain>      # DNS lookup
```

## Disk

```bash
df -h             # filesystem usage
du -sh *          # size of items
lsblk             # block devices
mount / umount
```

## Shell basics

```bash
history
!!                # repeat last command
!<n>              # repeat command n
alias ll='ls -la'
export VAR=value
echo $VAR
cmd1 | cmd2       # pipe
cmd > out 2>&1    # redirect output + errors
```
