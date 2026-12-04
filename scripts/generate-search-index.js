import { writeFile } from 'node:fs/promises';
import {
  lessons,
  qaQuestionSets,
  scenarios,
  frameworks,
  roadmaps,
  blogPosts,
} from '../lib/seed-content.js';
import { companyInterviewSets } from '../lib/company-interviews.js';

const entries = [];
for (const lesson of lessons) {
  entries.push({
    type: 'Lesson',
    title: lesson.title,
    summary: lesson.description,
    searchText: `${lesson.title} ${lesson.description} ${lesson.topic} ${lesson.tags.join(' ')}`,
    href: `/learn/${lesson.trackId}/${lesson.slug}`,
  });
}
for (const set of qaQuestionSets) {
  for (const question of set.questions) {
    entries.push({
      type: 'Interview question',
      title: question.title,
      summary: question.shortAnswer,
      searchText: `${question.title} ${question.detailAnswer} ${question.tags.join(' ')}`,
      href: `/interview-questions/${set.id}`,
    });
  }
}
for (const set of companyInterviewSets) {
  for (const question of set.questions) {
    entries.push({
      type: `${set.company} interview bank`,
      title: question.title,
      summary: `${set.company} · ${question.shortAnswer}`,
      searchText: `${set.company} ${set.description} ${set.focus} ${question.title} ${question.detailAnswer} ${question.tags.join(' ')}`,
      href: `/interview-questions/${set.id}`,
    });
  }
}
for (const scenario of scenarios) {
  entries.push({
    type: 'Scenario',
    title: scenario.title,
    summary: scenario.problem,
    searchText: `${scenario.title} ${scenario.problem} ${scenario.tags.join(' ')}`,
    href: `/scenarios/${scenario.slug}`,
  });
}
for (const framework of frameworks) {
  entries.push({
    type: 'Framework',
    title: framework.title,
    summary: framework.description,
    searchText: `${framework.title} ${framework.description} ${framework.tags.join(' ')}`,
    href: `/frameworks/${framework.slug}`,
  });
}
for (const roadmap of roadmaps) {
  entries.push({
    type: 'Roadmap',
    title: roadmap.role,
    summary: roadmap.description,
    searchText: `${roadmap.role} ${roadmap.description}`,
    href: `/roadmaps/${roadmap.slug}`,
  });
}
for (const post of blogPosts) {
  entries.push({
    type: 'Blog',
    title: post.title,
    summary: post.summary,
    searchText: `${post.title} ${post.summary} ${post.tags.join(' ')}`,
    href: `/blogs/${post.slug}`,
  });
}

await writeFile('public/search-index.json', JSON.stringify(entries));
console.log(`Generated a static search index with ${entries.length} entries.`);
