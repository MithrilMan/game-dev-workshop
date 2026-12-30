## Solo the silence

Play A once, then select Bell and play again. The hammer hits in the picture but the isolated output is silent. The solo button monitors the result after the game has made its decision. It does not audition the raw bell recording.

That distinction gives you a useful debugging test. If the warning is present when isolated but disappears in the full mix, another sound might be masking it. Try ducking the machinery. If there are no warning samples at all, moving the faders cannot help. In a real project, also check whether the event fired and whether its route is muted. Here the event list confirms the request and its rejection.

## Make room without adding a slot

Switch to B. The winch has medium priority, the ratchet low and the bell high. The bell takes the ratchet’s place at 800 ms. The two active sounds are now the winch and the alarm. Listen to the ratchet by itself. Its regular series of ticks ends early. The winch keeps the same timing and level.

This is voice stealing. It trades one ongoing sound for a more important arrival. The visible mechanism keeps turning either way. If the ratchet were a persistent loop, stopping its voice could leave it silent long after the bell finishes. Decide whether a loop should resume, restart later or stay gone. This example never brings a retired voice back.

## Try to make the rules agree

Raise the limit to three. Every request fits. Both policies now produce the same mix. Lower the limit to one and watch the earlier decision at 250 ms. Even the priority rule declines the ratchet because it ranks below the winch. The higher-priority bell can still replace the winch later.

Listen without looking and identify the missing part. A busy mix can make a wrong admission policy sound almost reasonable. Pair the audible result with a log of requests, decisions and active voices before choosing which sound to sacrifice.
