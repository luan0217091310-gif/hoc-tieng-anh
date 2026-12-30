import { expect, it } from "vitest";
import { lessons } from "@content/index.ts";
import type { Compose, Speak } from "@content/types.ts";
import { reviewByRules } from "@/lib/rules.ts";

/* Bài làm đúng đề nhưng nói khác bài mẫu. Thêm chữ nhận biết thì thêm bài vào đây, đừng siết tới mức bài đúng không được nhận. */
const ANSWERS: [string, string][] = [
  ["noi-a2-4-3", "This is a small café. A girl is talking to a customer, and another person is preparing drinks behind the counter."],
  ["noi-b1-4-3", "This picture shows a busy market on the water. A lady is rowing a small boat near the camera, and other boats are beside her. It must be a lovely place to visit."],
  ["noi-b2-4-2", "An engineer is standing high above a river at a construction site. He could be checking the steel. I don't want to do this job, since I hate high places."],
  ["viet-a2-4-3", "We are a family of six. My mum teaches maths and my dad drives a taxi. I have two brothers. They play football every weekend and they are very noisy."],
  ["viet-a2-4-3", "There are five of us at home. My grandma is retired. She grows vegetables in the garden. My cousins visit us on Sundays."],
  ["viet-a2-5-2", "Hello, I booked a room from Friday to Sunday. We will be there around 10 p.m. Is it OK to get the key at that time? Also, is there somewhere for my car? Thanks a lot."],
  ["viet-b1-4-2", "Dear Ms. Carter, I am writing about our meeting on Tuesday at 9. I need to visit a customer that morning. Could we meet on Tuesday afternoon at 3 or on Wednesday at 10? I am sorry for the trouble. Kind regards, Lan"],
  ["viet-b1-5-2", "Last summer I got a new backpack. It is comfortable and has many pockets, which is perfect for travel. The only bad thing is the color. If you travel a lot, buy one."],
  ["viet-b1-6-2", "I go to the gym three times a week. When I was at university I never moved much and I was always tired. Nowadays I have more energy and I sleep well, which makes me happier."],
  ["viet-b2-4-2", "Dear Mr. Hill, I am sorry to tell you that your website will not be ready this Friday. One of our designers is unwell. Another designer is helping us, and we are testing the pages at the same time. We expect to finish next Friday. If you would like to talk, please phone me. Kind regards, Lan"],
  ["viet-b2-5-2", "I am against phones in class. The first reason is that students stop listening. Besides, messages make noise. When I was at school, my friend played games in every lesson. On the other hand, phones can help students look up words. All in all, they should stay in the bag."],
  ["noi-1-s2-1", "Some people are having a meeting around a table. A man is taking notes while a woman is talking. I can see some notebooks and a phone."],
  ["noi-1-s2-2", "This looks like a train station. A few passengers are carrying bags. The ceiling is very high and there is a big clock."],
  ["noi-1-s3-1", "I go to the grocery near my office. Usually on Sundays."],
  ["noi-1-s3-2", "I'd rather go to the store. I can see the fruit and choose it myself, so I know it is good."],
  ["noi-1-s3-3", "For me it has to be clean. When a store is dirty, I don't trust the meat."],
  ["noi-1-s4-1", "The fair is on Friday, October 9. It starts at nine in the morning."],
  ["noi-1-s4-2", "I'm afraid that's not right. The ticket doesn't include food, but there is a break at one, so you can bring your own lunch."],
  ["noi-1-s4-3", "There are two talks for you. At ten there is one about starting small businesses in Room A. At two there is a workshop on writing plans in Room B."],
  ["noi-1-s5-1", "I totally agree. The main reason is that workers save time. My cousin works from home on Mondays, and she finishes more work on that day."],
  ["viet-1-w2-1", "Hi Marion, I'd love to help. How many people are coming? Do we have a table for the food? I can bring some music and a ball for the children. See you soon, Lan"],
  ["viet-1-w2-2", "Dear Mr. Olsen, Please accept our apology. Our worker put the other pair in your box. We'll ship the brown shoes today, and we'll pay for the return of the black pair. Kind regards, Lan"],
  ["viet-1-w3-1", "I would rather watch an experienced worker. The main reason is that I can ask questions. Besides, books get old. When I joined a bakery, the baker showed me how to make bread, and I learned it in a week. All in all, watching is better for me."],
  ["noi-2-s2-1", "Two chefs are busy in a restaurant. One man has very short hair and he is cutting something. I can see bottles and a pile of dishes."],
  ["noi-2-s2-2", "It could be a big train station. Travelers are hurrying to their gates. There are shops on both sides and a clock on the right."],
  ["noi-2-s3-1", "Almost every evening. I walk there alone because it is quiet."],
  ["noi-2-s3-1", "Not very often, maybe once a month, and my kids come with me."],
  ["noi-2-s3-2", "I was there two days ago. My son rode his bike and I sat under a tree."],
  ["noi-2-s3-3", "A café, I think. After a long walk I always want a cold drink, so it would be great to have one there."],
  ["noi-2-s4-1", "They start on June 7th. You should sign up before the end of May."],
  ["noi-2-s4-2", "Unfortunately, the center doesn't have cameras for students, so please bring one from home."],
  ["noi-2-s4-3", "Sure, there are two. On Tuesday you can learn Italian food, and on Saturday you can learn Vietnamese food. They cost 90 and 80 dollars."],
  ["noi-2-s5-1", "I'd rather decide each day. One reason is the weather. When I went to Sapa, it rained for two days, so I changed everything and visited a museum."],
  ["viet-2-w2-1", "Dear Nora, Thanks for writing. Saturday mornings are good for me. How about cooking a simple dish together? We could also play word games in small teams. Best wishes, Lan"],
  ["viet-2-w2-2", "Dear Ms. Whitfield, Thank you for your reply. I can visit your office next Friday. Last summer I volunteered at a museum and took groups of students around it. How many people are there in each tour? Kind regards, Lan"],
  ["viet-2-w3-1", "I do not agree. I think a manager must be fair first. One reason is that workers leave when the rules are different for each person. Besides, listening takes time. My first manager listened to everyone, but he never decided anything. To sum up, being fair is more important."],
];

const find = (id: string) => {
  const lesson = lessons.find((l) => id.startsWith(`${l.id}-`) && /^\d+$/.test(id.slice(l.id.length + 1)))!;
  return lesson.items[Number(id.slice(lesson.id.length + 1)) - 1] as Compose | Speak;
};

it("nhận ra phần lớn cách nói khác bài mẫu, chỗ không nhận ra thì không báo thiếu", () => {
  const points = ANSWERS.flatMap(([id, text]) => {
    const item = find(id);
    return reviewByRules(item, text).points.filter((p) => item.points.some((q) => q.text === p.text));
  });
  expect(points.filter((p) => !p.ok && !p.maybe)).toEqual([]);
  expect(points.filter((p) => p.ok).length / points.length).toBeGreaterThan(0.85);
});
