# Instrucciones para agentes

## Commits

- NO poner a Claude como autor ni coautor en los commits: no añadir líneas `Co-Authored-By: Claude ...` ni menciones a Claude/IA en los mensajes de commit.

## Pull requests

- Cada vez que se cierre una PR con merge squash, se debe eliminar la rama source de la PR (remota y, si existe, local).
    - Por ejemplo: `gh pr merge <nº> --squash --delete-branch`, o `git push origin --delete <rama>` si la PR ya se ha cerrado.
