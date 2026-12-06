# Best One Line of Python

[![competition](https://make.fun/bounty/u-mfnakmal-best-one-line-of-python-04eb5875/competition.svg)](https://make.fun/bounty/u-mfnakmal-best-one-line-of-python-04eb5875)
[![rank](https://make.fun/bounty/u-mfnakmal-best-one-line-of-python-04eb5875/rank.svg)](https://make.fun/bounty/u-mfnakmal-best-one-line-of-python-04eb5875)
[![reward](https://make.fun/bounty/u-mfnakmal-best-one-line-of-python-04eb5875/reward.svg)](https://make.fun/bounty/u-mfnakmal-best-one-line-of-python-04eb5875)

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
