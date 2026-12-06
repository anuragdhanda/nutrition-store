import type { BlogPost } from '@/types'

/** Editorial content used by the Diet Plans & Journal page. */
export const BLOG_POSTS: BlogPost[] = [
  {
    slug: 'weight-gain-basics',
    title: 'The weight gain basics nobody tells you',
    excerpt:
      'A practical, no-nonsense guide to adding healthy weight without relying on a mass gainer alone.',
    category: 'Weight Gain',
    readTime: '6 min read',
    date: '2026-11-18',
    image: '/images/blog/weight-gain.svg',
    sections: [
      {
        heading: 'Start with a small calorie surplus',
        body:
          'Healthy weight gain is not about eating everything in sight. Start with 300–500 extra calories per day and aim for 0.25–0.5 kg of weight gain per week. That is enough to build tissue without adding unnecessary fat.',
        list: [
          'Add one calorie-dense snack: peanut butter toast, banana shake, or curd with nuts.',
          'Eat four meals instead of three, rather than forcing oversized portions.',
          'Track your morning weight once a week, not every day.',
        ],
      },
      {
        heading: 'Protein is the building material',
        body:
          'Aim for roughly 1.6–2 g of protein per kilogram of body weight each day. Rotate dal, paneer, eggs, curd, soya, chicken and fish. A whey shake is simply a convenient way to close the gap — not a replacement for real meals.',
      },
      {
        heading: 'Lift, don’t just eat',
        body:
          'Without resistance training, extra calories are more likely to become fat. Train each major muscle group twice a week, add weight or reps gradually, and sleep seven to nine hours. This is where the actual change happens.',
      },
      {
        heading: 'When supplements make sense',
        body:
          'Use a mass gainer only if you genuinely struggle to eat enough. Otherwise, whey protein plus creatine and a good multivitamin covers most needs. Come to the store with your current routine and we will help you choose the smallest effective stack.',
      },
    ],
  },
  {
    slug: 'fat-loss-without-muscle-loss',
    title: 'How to lose fat without losing muscle',
    excerpt:
      'Cut the weight, keep the strength. A simple framework for a sustainable calorie deficit.',
    category: 'Weight Loss',
    readTime: '7 min read',
    date: '2026-11-08',
    image: '/images/blog/weight-loss.svg',
    sections: [
      {
        heading: 'Keep the deficit small',
        body:
          'Aim to lose roughly 0.5–0.75% of body weight per week. Faster loss usually means more muscle and strength loss. For a 75 kg person, that is around 0.4–0.55 kg per week.',
        list: [
          'Keep protein high: 1.8–2.2 g per kg body weight.',
          'Keep strength training in the plan. Cardio alone is not a strategy.',
          'Take waist measurements, not just scale weight.',
        ],
      },
      {
        heading: 'Build meals around protein and fibre',
        body:
          'Fill half your plate with vegetables, a quarter with lean protein, and a quarter with a measured portion of rice, roti or potato. This keeps meals satisfying without needing to count every gram.',
      },
      {
        heading: 'Use supplements as support',
        body:
          'Whey isolate is useful when protein intake is low. Fat burners are not magic — no product can replace a calorie deficit. If you use one, choose a simple, well-labelled formula and avoid stacking multiple stimulants.',
      },
      {
        heading: 'Plan for weekends',
        body:
          'One unplanned meal does not ruin your progress. A full weekend of grazing does. Keep two meals on the weekend simple and high-protein, then return to the plan at the next meal, not next Monday.',
      },
    ],
  },
  {
    slug: 'high-protein-veg-meals',
    title: 'High-protein Indian meals for a vegetarian plan',
    excerpt:
      'Paneer, dal, soya and curd — how to build satisfying meals around ingredients you already have.',
    category: 'Nutrition',
    readTime: '5 min read',
    date: '2026-10-29',
    image: '/images/blog/veg-protein.svg',
    sections: [
      {
        heading: 'Build each meal around a protein anchor',
        body:
          'Vegetarian meals often become carb-heavy without enough protein. Decide the protein first, then add the grain and vegetables around it. Anchors include paneer, Greek curd, eggs, soya chunks, dal, rajma and chana.',
        list: [
          'Breakfast: besan chilla + curd + mint chutney.',
          'Lunch: rajma, rice, salad and a bowl of curd.',
          'Snack: roasted chana or a fruit shake with milk.',
          'Dinner: paneer bhurji, two rotis and sautéed vegetables.',
        ],
      },
      {
        heading: 'Combine sources',
        body:
          'Dal and rice together provide a stronger amino acid profile than either alone. Rotate legumes across the week so you do not rely on one source. A plant protein blend can help if you consistently fall short.',
      },
      {
        heading: 'Do not fear ghee',
        body:
          'A teaspoon of ghee can make a meal more satisfying and helps you absorb fat-soluble vitamins. The total calorie balance still matters, but small amounts of traditional fats are not the enemy.',
      },
    ],
  },
  {
    slug: 'creatine-guide',
    title: 'Creatine: the most researched supplement, explained',
    excerpt:
      'Dose, timing, loading and the myths worth ignoring. A short, practical guide.',
    category: 'Training',
    readTime: '4 min read',
    date: '2026-10-12',
    image: '/images/blog/creatine.svg',
    sections: [
      {
        heading: 'What it does',
        body:
          'Creatine increases phosphocreatine stores in muscles, helping you produce more energy during short, intense efforts. Expect better training performance over time — not overnight muscle.',
      },
      {
        heading: 'How much and when',
        body:
          'Three to five grams of creatine monohydrate daily is enough for most people. Timing does not matter much. Take it with water, consistently. Loading is optional; it saturates muscles faster but is not necessary.',
      },
      {
        heading: 'Hydration and safety',
        body:
          'Drink enough water through the day. Creatine is safe for healthy adults when used as directed. If you have kidney concerns or are pregnant, speak to a doctor first. Ignore claims that it causes cramps or hair loss — the evidence is weak.',
      },
    ],
  },
  {
    slug: 'training-split-for-beginners',
    title: 'A beginner training split that actually fits your week',
    excerpt:
      'Three days, four days or five days — pick the plan you can repeat consistently.',
    category: 'Training',
    readTime: '6 min read',
    date: '2026-09-24',
    image: '/images/blog/training.svg',
    sections: [
      {
        heading: 'Three-day full body',
        body:
          'Perfect for beginners or busy schedules. Do squats, a horizontal push, a horizontal pull, a hinge and a carry on non-consecutive days. Add a set or a little weight most weeks.',
      },
      {
        heading: 'Four-day upper/lower',
        body:
          'Upper, lower, rest, upper, lower. This gives each muscle group two exposures a week with enough recovery. Keep one or two compound lifts at the start of each session.',
      },
      {
        heading: 'Five-day push pull legs',
        body:
          'Useful if you have the time and recovery capacity. Do not add volume just because the split has five days; most of the progress comes from consistency, sleep and food.',
      },
    ],
  },
  {
    slug: 'sleep-and-recovery',
    title: 'Why sleep is the supplement you are not taking',
    excerpt:
      'Recovery, appetite and training quality all start with what happens after you switch off the lights.',
    category: 'Nutrition',
    readTime: '4 min read',
    date: '2026-09-02',
    image: '/images/blog/recovery.svg',
    sections: [
      {
        heading: 'Seven to nine hours',
        body:
          'Short sleep raises hunger, reduces training performance and slows recovery. If you are training hard, treat sleep as part of the programme, not an afterthought.',
        list: [
          'Keep a consistent wake-up time, even on weekends.',
          'Get morning daylight and dim screens at night.',
          'Avoid heavy meals and stimulants close to bedtime.',
        ],
      },
      {
        heading: 'Rest days are training days',
        body:
          'Muscle is built during recovery. Walking, mobility work and easy cycling can help recovery without adding fatigue. More training is not always better training.',
      },
    ],
  },
]

export function getBlogPost(slug: string) {
  return BLOG_POSTS.find((post) => post.slug === slug)
}
