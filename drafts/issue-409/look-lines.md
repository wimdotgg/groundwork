# Lines that #425 adds to gate-sweep.yml

The job `drift`, word for word. Each one passes `GATE_RUN` or `GATE_LINE` in `scripts/look-files.mjs`; none has to be added.

```yaml
  drift:
    needs: plan
    if: needs.plan.outputs.mode != '' && github.event_name != 'workflow_run'
    runs-on: ubuntu-latest
    timeout-minutes: 10
    environment: main
    permissions:
      contents: read
      issues: write
    steps:
      - uses: actions/checkout@3d3c42e5aac5ba805825da76410c181273ba90b1 # v7.0.1
        with:
          ref: ${{ github.event.repository.default_branch }}
          persist-credentials: false
      - uses: actions/setup-node@949feb2413d6458794dcd2491c4babbbce0c15c1 # v7.1.0
        with:
          node-version: 24
          package-manager-cache: false
      - id: keeper
        uses: actions/create-github-app-token@64ab729a6294000f5aa4a4bc0b73d1f32bc45510 # v3.3.0
        with:
          client-id: ${{ vars.KEEPER_APP_CLIENT_ID }}
          private-key: ${{ secrets.KEEPER_APP_KEY }}
          permission-actions: read
          permission-contents: read
          permission-issues: read
      - env:
          GITHUB_TOKEN: ${{ github.token }}
          KEEPER_TOKEN: ${{ steps.keeper.outputs.token }}
          GATE_MODE: ${{ needs.plan.outputs.mode }}
        run: node scripts/gate/sweep.mjs drift
```

The other change of #425 there is the comment above `act`. Lines that are not on the list stand in `on:`, `concurrency:` at the top, `plan` and `sweep`. Neither job names an environment, so Look judges them and finds no deploy; `sweep` hands on a secret and is listed under `unreadable`, as before.
