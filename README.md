# Amer Karim — Rutherford Scattering

The alpha particle scattering experiment as a working page: how close an alpha gets to a nucleus, the energy needed to get closer, and what the comparison between elements shows about the size of the nucleus.

**Live page:** https://amerkarim8.github.io/Amer-Karim-Rutherford-Scattering/

## What it does

- **Closest approach.** The kinetic energy and the element give the distance of closest approach in femtometres and in metres, the energy in joules, the alpha's speed and that speed as a fraction of the speed of light.
- **The reverse.** A distance you want tells you the energy the alpha needs.
- **A comparison of four targets** at the same energy, which is the quickest way to see that the nucleus with the larger charge pushes the alpha away sooner.

Every number comes from `lib.js`, the same file the test suite runs. The page and its messages are in Arabic.

## The physics

    d = k · 2Ze² / E        k = 1 / 4πε₀

An alpha carries two elementary charges, so the factor 2Z. All the kinetic energy becomes electric potential energy at the closest point, which is why d falls as the energy rises. A 5 MeV alpha gets within 45.5 fm of a gold nucleus (Z = 79) and within 7.49 fm of aluminium (Z = 13). Those distances are much larger than the nucleus itself, about 7 fm for gold, which is exactly what Rutherford saw: the alpha never touches the nucleus, so the nucleus must be tiny and the atom mostly empty.

## Worked cases

- 5 MeV on gold: 45.50 fm, 8.011 × 10⁻¹³ J.
- 10 MeV on gold: 22.75 fm, half the distance for twice the energy.
- 5 MeV on aluminium: 7.49 fm.
- A 5 MeV alpha moves at 1.55 × 10⁷ m/s, 5.2 percent of the speed of light.

## What it does not do

No scattering angle distribution, no Rutherford cross-section, no nuclear radius fitting from the deviation at high energy, and no screening by the electrons.

## Why the numbers can be trusted

The suite in `test/rutherford.test.mjs` covers nine cases: the 5 MeV gold distance and energy, the halving at twice the energy, the nearer approach to aluminium, the round trip from distance back to energy, the alpha speed and its fraction of c, the four target table order, every refusal with its Arabic message (a zero energy, atomic number or distance, a word, an unknown element), the library in a bare context, and that the page loads the same library with no second copy of the permittivity constant.

```bash
npm test
```

## Files

- `lib.js` — the physics, no DOM, works in the page and in Node.
- `index.html` — the page, three sections, Arabic labels, numbers isolated left to right.
- `test/rutherford.test.mjs` — the suite.
- `.github/workflows/ci.yml` — runs the suite on Node 18, 20 and 22.

MIT licensed.
