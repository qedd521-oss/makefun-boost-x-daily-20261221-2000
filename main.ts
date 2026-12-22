// Boost make.fun's newest posts on X
// Entry for make.fun bounty boost-x-daily-20261221-2000 by @fang-xu
// Play code: makefun-cape-tundra-vine
// Each post quotes a different @makefunai pool post and carries the play code.

const posts: string[] = [
  "https://x.com/3a2oo/status/2135360101271982581",
  "https://x.com/3a2oo/status/2135360240761905235",
  "https://x.com/3a2oo/status/2135360384483868987",
  "https://x.com/3a2oo/status/2135370909313835383",
];

console.log(`Boost X entry: ${posts.length} quote posts by @3a2oo for @makefunai`);
for (const [index, post] of posts.entries()) {
  console.log(`${index + 1}. ${post}`);
}
