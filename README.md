# Best One Line of Python

[![make.fun · u-mfnakmal-best-one-line-of-python-04eb5875](https://make.fun/badge/u-mfnakmal-best-one-line-of-python-04eb5875.svg)](https://make.fun/bounty/u-mfnakmal-best-one-line-of-python-04eb5875?utm_source=github&utm_medium=readme&utm_campaign=u-mfnakmal-best-one-line-of-python-04eb5875)
[![rank](https://make.fun/badge/u-mfnakmal-best-one-line-of-python-04eb5875/briskstork49/best-one-line-python/rank.svg)](https://make.fun/bounty/u-mfnakmal-best-one-line-of-python-04eb5875/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-mfnakmal-best-one-line-of-python-04eb5875)
[![reward](https://make.fun/badge/u-mfnakmal-best-one-line-of-python-04eb5875/briskstork49/best-one-line-python/reward.svg)](https://make.fun/bounty/u-mfnakmal-best-one-line-of-python-04eb5875?utm_source=github&utm_medium=readme&utm_campaign=u-mfnakmal-best-one-line-of-python-04eb5875)

One line of Python that flattens arbitrarily nested JSON lists read from stdin,
using anonymous self-applying recursion — no named function required.

```python
print((lambda f: f(f, __import__('json').load(__import__('sys').stdin)))(lambda s, x: [y for i in x for y in (s(s, i) if isinstance(i, list) else [i])]))
```

```sh
echo '[[1,[2,[3,4]]],5]' | python3 -c "$(cat entry.txt)"
# [1, 2, 3, 4, 5]
```

`main.ts` writes the one-liner to `/output/entry.txt`.
