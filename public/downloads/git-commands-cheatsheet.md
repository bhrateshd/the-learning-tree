# Git Commands Cheat Sheet

## Everyday workflow

```bash
git clone <url>
git status
git add <file>          # stage a file
git add .               # stage everything
git commit -m "message"
git pull                # fetch + merge
git push
```

## Branching

```bash
git branch              # list branches
git branch <name>       # create
git switch <name>       # switch (or: git checkout <name>)
git switch -c <name>    # create + switch
git merge <name>        # merge into current
git branch -d <name>    # delete merged branch
```

## Undo

```bash
git restore <file>            # discard working-tree changes
git restore --staged <file>   # unstage
git commit --amend            # fix last commit
git reset --soft HEAD~1       # undo commit, keep changes staged
git reset --hard HEAD~1       # undo commit, discard changes (careful!)
git revert <commit>           # new commit that undoes a commit
```

## History

```bash
git log --oneline --graph --decorate
git diff                 # working tree vs index
git diff --staged        # index vs last commit
git show <commit>
```

## Stash

```bash
git stash
git stash pop
git stash list
```

## Rebase

```bash
git rebase <branch>
git rebase -i HEAD~3     # interactive: squash / reword / reorder
git push --force-with-lease   # safe force push after rebasing your own branch
```

## Collaboration

```bash
git remote -v
git fetch
git pull --rebase
git push -u origin <branch>
```

## Configuration

```bash
git config --global user.name "Your Name"
git config --global user.email "you@example.com"
git config --global init.defaultBranch main
```
