# UML models

Each diagram is provided as **Mermaid** (`.mmd`, renders on GitHub) and **PlantUML** (`.puml`, for the PDF report).

| # | Diagram | Mermaid | PlantUML | Why it was used (paste under the figure in 01_Report.pdf) |
|---|---|---|---|---|
| 1 | Component | `01_component.mmd` | `01_component.puml` | A component diagram clarifies how a framework-free front end is split into markup, styling, behaviour modules and third-party services. |
| 2 | Use case | `02_use_case.mmd` | `02_use_case.puml` | A use case diagram fixes the system scope and shows that the site has visitors, reviewers and a maintainer but no login. |
| 3 | Class | `03_class.mmd` | `03_class.puml` | A class diagram models the hobby-content hierarchy and the responsibilities of the JavaScript modules. |
| 4 | Sequence — language | `04_sequence_language_switch.mmd` | `04_sequence_language_switch.puml` | A sequence diagram visualizes the temporal flow of the client-side language switch, proving the UI updates without a reload or network request. |
| 5 | Sequence — contact | `05_sequence_contact.mmd` | `05_sequence_contact.puml` | A sequence diagram documents the contact flow and shows the static site never handles form data. |
| 6 | Activity | `06_activity.mmd` | `06_activity.puml` | An activity diagram shows the visitor's navigation path and decision points from landing page to Achievements. |
| 7 | Deployment | `07_deployment.mmd` | `07_deployment.puml` | A deployment diagram shows which artifacts run in the browser, on the static host and on external services. |

Render: paste `.mmd` into https://mermaid.live and `.puml` into https://www.planttext.com/ , then export PNG/SVG.
Note: Mermaid has no native use-case diagram, so `02_use_case.mmd` is a flowchart styled as one.
