import fs from 'fs';
import path from 'path';
import Portfolio from '@/components/Portfolio';

const projectKeys = ['minihrwork', 'fixkosten', 'thesis', 'nhie', 'events', 'quiz'];
const extensions = ['png', 'jpg', 'jpeg', 'webp'];

// Looks for screenshots in public/projects/<key>.<ext> at build time.
// Projects without a screenshot get a neutral placeholder.
function findScreenshots(): Record<string, string> {
  const shots: Record<string, string> = {};
  const dir = path.join(process.cwd(), 'public', 'projects');

  for (const key of projectKeys) {
    for (const ext of extensions) {
      if (fs.existsSync(path.join(dir, `${key}.${ext}`))) {
        shots[key] = `/projects/${key}.${ext}`;
        break;
      }
    }
  }
  return shots;
}

export default function Home() {
  return <Portfolio shots={findScreenshots()} />;
}
