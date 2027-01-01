# Recursive Self-Improvement

### Read it on the site: **[divine-benevolence.github.io/rsi](https://divine-benevolence.github.io/rsi/)**

This repository is the guide's source. The well, the labs and the page that tunes itself only work on the rendered pages.

<a href="https://divine-benevolence.github.io/rsi/"><img src="assets/social.png" alt="An endless well of rings, each showing a tool that was used to make a better tool" width="100%"></a>

What happens when the thing that is being improved is the thing that does the improving? From flint to frontier labs: the kinds, the trade-offs, who does it today, what holds it back, where it is heading, what nobody has built yet, and the work that is left for people.

| Part | Chapters |
|---|---|
| The idea | [What RSI is, and what it is not](https://divine-benevolence.github.io/rsi/01_what_it_is) · [Anatomy of a loop](https://divine-benevolence.github.io/rsi/02_anatomy) · [Where the idea came from](https://divine-benevolence.github.io/rsi/03_origins) |
| What can be rewritten | [The kinds, and their trade-offs](https://divine-benevolence.github.io/rsi/04_kinds) · [Improving the answer](https://divine-benevolence.github.io/rsi/05_answers) · [Learning from itself](https://divine-benevolence.github.io/rsi/06_learning) · [Agents that rewrite themselves](https://divine-benevolence.github.io/rsi/07_agents) · [Finding better algorithms](https://divine-benevolence.github.io/rsi/08_algorithms) · [AI that does AI research](https://divine-benevolence.github.io/rsi/09_research) · [Inside the labs](https://divine-benevolence.github.io/rsi/10_labs) |
| What holds it back | [The arithmetic of takeoff](https://divine-benevolence.github.io/rsi/11_takeoff) · [The judge is the bottleneck](https://divine-benevolence.github.io/rsi/12_judge) · [Keeping hold of it](https://divine-benevolence.github.io/rsi/13_control) |
| Where it goes | [What happens to model optimization](https://divine-benevolence.github.io/rsi/14_optimization) · [Where things are headed](https://divine-benevolence.github.io/rsi/15_headed) · [Not built yet](https://divine-benevolence.github.io/rsi/16_not_yet) |
| You | [The work that is left](https://divine-benevolence.github.io/rsi/17_work) · [The skill set](https://divine-benevolence.github.io/rsi/18_skills) |

Every chapter has a figure, a live lab, a section on where its subject is headed, a summary for a ten-year-old, and its sources with a note on how much of each was read.

## Build it

```bash
git clone https://github.com/divine-benevolence/rsi && cd rsi
bundle install
LC_ALL=C.UTF-8 bundle exec jekyll serve
```

Then open [localhost:4000/rsi](http://localhost:4000/rsi/). The experiment of chapter 6 needs Python and PyTorch: `python3 lab/self_teach.py exact 0`, about ten minutes on one processor core.

**Licence:** [MIT](LICENSE) for text and code. The typefaces Recursive and Vollkorn are under the SIL Open Font License.
