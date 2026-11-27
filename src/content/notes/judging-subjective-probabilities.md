---
title: Judging Subjective Probabilities
stage: seedling
planted: 2026-11-27
topics: [probability]
---

In [[subjective-probabilities]] I explained why it's valuable to use subjective
probabilities. Here I want to explain how to judge whether such a number is
actually correct or not.

I'll use the same example. I say: "I think there is a 10% chance that my
neighbor will go to Madagascar on vacation in two years."

Then two years pass and either the neighbor went to Madagascar or they didn't.
What do we do with the 10%? Was I right or was I wrong either way?

The honest answer is: It's impossible to tell!

If they don't go to Madagascar, I can say, "Well, I did put 90% on them not
going, therefore I am right." And if they do go, I can say, "Well, I did say
10% chance that they would go, not 0%, therefore I am right."

Of course, you must not forget that, had I said "I think it's unlikely that
they'll go to Madagascar", we would have _exactly_ the same problem. So this is
not a fault of the numeric estimate. In fact, _weaseling_ out is even more
common in this case because words like _unlikely_ have so much room for
interpretation that we can easily claim that they meant something stronger than
we originally intended, and maybe even believe it ourselves.

Does this mean that numeric estimates buy us nothing? No, it does not mean
that!

The numeric estimate allows you to compare the predictions of different people
on the same question, and it allows you to compare how a person does over time
when making many predictions.

If I think that there is a 10% chance that my neighbor will go to Madagascar,
my friend Paul thinks it's 80% likely, and the neighbor ends up going to
Madagascar, we can all agree that Paul was _more correct_ than I was, right?
And this despite the fact that both Paul and I allowed for the possibility of
the neighbor going or not going. We both had some uncertainty about the
outcome. If this is not intuitive, ask yourself how you would react if two of
your colleagues made a prediction. One says, "It's very unlikely that there
will be tacos for lunch," and the other, "It's very **likely** there will be
tacos for lunch!" During lunch (tacos!), both claim they were right about their
prediction. Do you look at one of them in disbelief? Why? After all, neither of
them claimed the opposite outcome was impossible!

Is there a way of quantifying this being _more correct_? Yes!

Let's make it a bit more visual. Assume that I have 100 marbles and two bowls,
one for YES and one for NO. I am considering my neighbor's vacation plans and I
distribute the marbles between the bowls:

- 10 marbles in the YES bowl
- 90 marbles in the NO bowl

Then the resolution comes: they ended up going. So the universe tells us that
the real, true answer is this:

- 100 marbles in the YES bowl
- 0 marbles in the NO bowl

![Three sketches of bowls labeled YES and NO. The prediction: about 10 marbles
in YES, about 90 in NO. The outcome: all 100 marbles in YES, NO empty. The
difference: two large heaps of about 90 marbles each lie on the
table.](../../assets/notes/judging-subjective-probabilities/bowls-mine.jpg)

To compare my prediction to reality, I can just take the difference on both
sides. The lower the difference, the better the prediction. To highlight the
fact that getting a higher score is worse, you could imagine each extra point
being one piece of confetti in your bed that you need to clean up in the
evening. You, of course, want as few pieces as possible.

That gives us 90 marbles on the YES side and 90 marbles on the NO side, which
adds up to 180 pieces of confetti in your bed.

$$
90 + 90 = 180
$$

![A person in pajamas sighs while sweeping lots of colorful confetti off their
bed with a hand broom and dustpan. Some pieces have fallen onto the
floor.](../../assets/notes/judging-subjective-probabilities/confetti.jpg)

This is simple, but it does not work perfectly, for mathematical reasons that I
don't want to get into right now. In technical terms, it's not a _strictly
proper scoring rule_.

Let's try something else. Again, we use the bowls and we compare at the end, but
now we square each difference (i.e. multiply each number by itself).

Again, we have 90 marbles on the YES side and 90 marbles on the NO side. We
square each of them, $$90 \times 90 = 8{,}100$$, and add them up, yielding
$$16,200$$ pieces of confetti.

$$
90 \times 90 + 90 \times 90 = 16{,}200
$$

![The same bed, now buried under a huge mountain of confetti that spills onto
the floor. The person sits next to it with their head on their knees, the broom
and dustpan abandoned on the
floor.](../../assets/notes/judging-subjective-probabilities/confetti-mountain.jpg)

For each prediction you make, you could end up with between 0 (perfect
prediction) and 20,000 (terrible prediction) pieces of confetti.

This is called the Brier score[^1] and it is a _strictly proper scoring rule_
that is often used because it's easy to calculate. One small caveat is that
when doing these kinds of calculations, we usually take probabilities to be a
number between 0 and 1 instead of a percentage between 0% and 100%, so the
Brier score always ends up being between 0 and 2 instead of 0 and 20,000.
Either way works; you just have to remember to divide by 10,000 at the very end
if you want to compare it with other people. In the earlier case, this gives us
a Brier score of 1.62.

$$
\frac{16{,}200}{10{,}000} = 1.62
$$

So, is a Brier score of 16,200 (or 1.62) good or bad? Impossible to tell! You
can only compare it to someone else's Brier score. For example, if we calculate
Paul's Brier score, we get 800 (or 0.08), which is much better.

$$
20 \times 20 + 20 \times 20 = 800
$$

We can also average a person's Brier score over time as they make many
predictions. Better predictors will have a lower average Brier score. Why is it
impossible to tell whether a specific Brier score was good or bad? Because we
have no way of judging in isolation whether a prediction was easy or hard.
Getting an (average) Brier score better than 5,000 (or 0.5) when predicting the
result of a literal coin flip is impossible (under normal circumstances). If,
however, I am predicting whether Paul will order a coffee after lunch, I may
easily achieve a Brier score of 8 (or 0.0008) since he is so predictable. Hard
predictions will always have higher (worse) Brier scores than easy ones, but to
judge whether a prediction is easy or hard, we have to compare with other
humans (or, more generally, predictors).

## Summarizing

Judging how good a particular prediction was is not possible, but it is
possible to compare different people predicting the same question, and it is
possible to evaluate the historical performance of different people over time.
Nonetheless, a useful everyday tool for evaluating predictions is the Brier
score. It's just worth keeping in mind that sometimes getting a high (bad)
Brier score is unavoidable and the only thing that _really_ matters is the
long-run average score as well as the performance relative to other people.

[^1]:
    Note that this is the original formulation by Brier, which ends up between
    0 and 2. For binary predictions it is very common to use a slightly
    different formula that always yields exactly half the score and thus always
    ends up between 0 and 1. The advantage of the original formulation is that
    it can be used for multi-category outcomes as well as binary ones. See
    [Wikipedia](https://en.wikipedia.org/wiki/Brier_score).

---

_The illustrations were generated with Gemini._
