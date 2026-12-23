'use client';

import Image from 'next/image';
import Atmosphere from './Atmosphere';
import { usePathname } from 'next/navigation';
import home from '../resources/sky.png';
import about from '../resources/about.png';
import projects from '../resources/projects.png';
import log from '../resources/log.png';
import links from '../resources/links.png';

const landscapes = { about, projects, log, links };

export default function Landscape() {
  const section = usePathname().split('/')[1];
  return (
    <div key={section} className="vista" data-scene={section} aria-hidden="true">
      <Image src={landscapes[section] || home} alt="" priority fill
        sizes="(max-width: 820px) 100vw, calc(100vw - 248px)" />
      <Atmosphere section={section} />
    </div>
  );
}
