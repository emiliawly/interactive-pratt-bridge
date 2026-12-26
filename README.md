# interactive-pratt-bridge
Interactive visualization of a 104.5 m Pratt pedestrian bridge with a moving point load and live support reactions.
[Open the live simulator](https://emiliawly.github.io/interactive-pratt-bridge/)
![Pratt bridge simulator showing a moving load and support reactions](bridge-preview.png)
## How it works
Move a vertical point load across a 22-panel Pratt bridge and observe
how the left and right support reactions change. Adjust the load magnitude
or reset the model to a 10 kN load at midspan.
## Engineering model
The span is modelled as simply supported. External vertical reactions
are calculated using static equilibrium. The truss drawing is schematic.
The calculation excludes self-weight, deflections and internal member forces.
## Built with
HTML, CSS, JavaScript and SVG.
