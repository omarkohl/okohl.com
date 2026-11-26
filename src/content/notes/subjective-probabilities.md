---
title: Subjective Probabilities
stage: seedling
planted: 2026-11-26
topics: [probability]
---

I sometimes encounter people who object to the use of probabilities to express
(un-)certainty about one-off future events, for example "Will my neighbor go on
vacation to Madagascar in two years?". I want to make my case for why using
probabilities is useful in such cases and what they _mean_.

Nobody objects to using probabilities for repeatable events like throwing a
coin. Everyone knows that the probability of heads is 50% because if you throw a
coin 10,000 times, it will land heads about 5,000 times.

$$
\frac{5{,}000}{10{,}000} \times 100\% = 50\%
$$

What about events that are not (easily) repeatable, like the Madagascar example?
My neighbor is unlikely to go on vacation 10,000 times, and even if they did,
each time they would be in vastly different circumstances, so it might not make
much sense to compare their vacation plans over multiple decades.

## Why object?

Let's say I do put 10% on my neighbor going to Madagascar in two years. Why do
you object to that? I suspect it's because of one of these reasons:

1. You think I _made up_ this number and numbers should only be used for real
   things, not made up ones.
2. You think I am trying to give my statement a _scientific legitimacy_ it does
   not deserve instead of simply saying "I think it's very unlikely but possible
   that my neighbor will go to Madagascar in two years", like a _normal_ person.
3. You are worried other people are going to take my argument more seriously
   because it includes a number. That is, you are worried I am cheating in the
   court of public opinion.

To be upfront, I am sure that there are people who are actively doing 2. and 3.
and that, all else being equal, people are more likely to take numeric arguments
more seriously. As for 1., I'll get to that later.

Nonetheless, I don't think this is enough to just throw my 10% out with the
bathwater. Because that's not why I (and many other people) use probabilities.

## What does the number mean?

I use such probabilities simply as a **communication** tool. A phrase like
"very unlikely but possible" has a wide range of possible interpretations.
Different people may say that phrase and mean vastly different things. By
giving you a number, I am giving you something precise you can compare with
other people's statements and with your own opinion.

OK, you may be willing to reluctantly go along with that, but does the 10%
actually say anything about what will _actually_ happen in real life? Does it
say anything about what my neighbor's plans _actually_ are? No! At least not _a
priori_. Whether you consider my opinion (prediction) to be worth anything, and
to say anything about how things will turn out, depends on whether you think I
know things about my neighbor that other people may not know. Do I have some
additional information? Am I knowledgeable? If yes, then you should trust my
prediction more than that of other people, possibly even more than your own. If
you think I'm an overconfident ass who has no idea about the topic at hand, then
you should ignore me, no matter which way I express my opinion, whether
numerically or not.

So, what does the 10% actually mean? My neighbor can either go on vacation to
Madagascar or not. It's a yes/no question, black or white. True! But there is
uncertainty about the future. We all recognize that in the language we use in
everyday life. We say "maybe", "probably", "likely" and "unlikely". When I say
it's "unlikely" that my neighbor will go to Madagascar, nobody replies: "They
either go or they don't; likelihood does not come into it!" However, the
everyday-language intuition is correct. Likelihood does come into it! It's the
quantification of your own uncertainty before you know the outcome. You will
have more certainty about what you are going to have for lunch than about my
neighbor's vacation plans even though there is some uncertainty about both (or
have you never changed your lunch plans at the last minute?).

## Where does the number come from?

So how _do_ I come up with the 10%? I ask myself, my own gut feeling, how my
opinion about my neighbor's vacation plans compares to other probabilistic
events that I can quantify well (like repeatedly throwing a coin). If I throw a
coin 2 times right now, is it more likely that I'll get 2 heads in a row (25%)
or that my neighbor will go to Madagascar? I think the 2 heads are more likely.
What about 3 heads in a row (12.5%)? Hmm, that feels roughly similar to the
Madagascar question. What about 5 heads in a row (3.125%)? I think the
Madagascar trip is much more likely than that! So I know that my subjective
probability is somewhere between 3.125% and 25%, and close to 12.5%.

Another way of coming up with the 10% is by asking myself what kind of monetary
bets I would accept (or actually bet with someone). For example, if someone
offered me $50 if my neighbor went to Madagascar and I had to pay $10 otherwise,
would I take that bet? No, I would not. What if the person offered me $200 if
the neighbor went and I still paid $10 otherwise? Yes, I would take it. This
tells me that my gut (!) thinks the probability is somewhere between 16.7% and
4.76%:

$$
\begin{aligned}
\frac{10}{10 + 50} \times 100\% &\approx 16.7\% \\[2ex]
\frac{10}{10 + 200} \times 100\% &\approx 4.76\%
\end{aligned}
$$

So, to recap, why use numerical probabilities for these cases? Because they
allow me to tell you, and you to understand, with higher precision what I mean,
and to compare that with what other people and you yourself think.

An additional reason I have not touched on is that using numbers allows one to
perform some numerical operations. For example, what if I'm wondering whether
my neighbor will go to Madagascar or my cousin will go to Mallorca? If I only
use vague words like "unlikely" for both events, I will end up with "maybe?"
for _that_ question, whereas if I use numbers, including one for both
happening, I can just calculate the answer: the probability of one event plus
the probability of the other minus the probability of both.

## Back to the objections

Coming back to the three points from earlier:

> 1. You think I _made up_ this number and numbers should only be used for real
>    things, not made up ones.

I kinda _did_ make up this number! It's my attempt to communicate my gut feeling
to you. Should you trust that number? Only insofar as you think I have anything
useful to say about my neighbor's vacation plans! Is it useful that I state a
number? If I have something useful to say, then yes, it's more useful than me
saying "I think it's unlikely that they'll go to Madagascar", and if I have
nothing useful to say, you should ignore me either way.

> 2. You think I am trying to give my statement a _scientific legitimacy_ it
>    does not deserve instead of simply saying "I think it's very unlikely but
>    possible that my neighbor will go to Madagascar in two years", like a
>    _normal_ person.
> 3. You are worried other people are going to take my argument more seriously
>    because it includes a number. That is, you are worried I am cheating in the
>    court of public opinion.

If you suspect someone is trying to do this, I invite you to call them out on
it! Say: "I think this person is not communicating what they actually believe
but is trying to manipulate the listeners!" In order to do that, you don't need
to call into question the valuable tool of attaching numbers to your opinions.

The purpose of these subjective probabilities is to convey my own world model to
you as accurately as I can, to minimize what is lost in translation. It does not
require or imply that my world model is any good. It's a communication tool.
