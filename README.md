# 🌙 Human–Agent Survival Ranking Task

What happens when every teammate knows something the others don’t? In this English-language demo, your team has crash-landed on the sunlit side of the Moon, about 120 km from base. You have enough oxygen and water. Your task is to rank six other supplies for the journey.

## 🔬 The experiment behind the demo

This interface is adapted from a graduate research study on how people use information shared in team conversations. Forty participants completed a **2 × 2 within-subjects experiment**: each participant experienced both interfaces in both team compositions.

| Design factor | Condition 1 | Condition 2 |
| --- | --- | --- |
| Interface | Chat only | Chat with a shared display |
| Team composition | One participant and two agents | One participant, one human teammate, and one agent |

### Survival scenarios

Participants ranked six supplies in each of four settings. The **Moon** scenario is available in this browser demo.

| Scenario | Team objective |
| --- | --- |
| 🌙 Moon | After a crash landing, reach a base about 120 km away. |
| 🏜️ Desert | After a vehicle breakdown, walk 6 km to a rendezvous point. |
| 🏔️ Snowy mountains | After a vehicle breakdown, reach a shelter 4 km away on foot. |
| 🌊 Adrift at sea | After a coastal research vessel breaks down, travel 2 km from an emergency platform to meet rescuers. |

The Moon task used a **hidden-profile design**. Its 36 facts were divided evenly among three teammates: each received 12 facts, two per item. Each teammate’s starting ranking reflected only the information available to that role. Discussion gave participants a chance to discover benefits or limitations they could not see on their own.

The study examined task understanding, team performance, similarity between final rankings, and participants’ experience of collaboration.

## 💬 What changes between interfaces?

| Chat only | Chat with a shared display |
| --- | --- |
| Select an item, review your private facts, and exchange messages. To revisit a teammate’s contribution, look back through the conversation. | Use the same chat alongside a table comparing all three rankings. Select an item to see which facts have been shared about it and who contributed each one. |

## 🚀 Try it locally

1. Download and extract the repository, or clone it with Git.
2. Open `index.html` in your browser. No installation, account, or API key is required.
3. Select a supply under **My ranking**. Choose **Add to message**, then **Send** to share a fact.
4. Use the arrows to revise your ranking. Switch between **Chat only** and **Shared display** to compare the layouts, then select **Review final ranking** to submit.

## 📦 Scope of this release

This standalone version preserves the Moon scenario’s item assignments, role-specific starting rankings, and benefit, limitation, and other-information labels in English. The two demo teammates use scripted replies, and participant responses are not saved. The original study also included live LLM responses, a human moderator workflow, additional scenarios, and post-task measures. Those components are not included here.
