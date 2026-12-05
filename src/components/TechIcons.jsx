import React from 'react';
import {
  SiC,
  SiHtml5,
  SiCss,
  SiJavascript,
  SiBootstrap,
  SiNodedotjs,
  SiExpress,
  SiEjs,
  SiMongodb,
  SiMysql,
  SiMongoose,
  SiGit,
  SiGithub,
  SiIntellijidea,
  SiDocker,
  SiLeetcode,
} from 'react-icons/si';
import { FaJava, FaAws, FaLinkedin } from 'react-icons/fa6';
import { VscVscode } from 'react-icons/vsc';
import {
  Binary,
  Boxes,
  Lightbulb,
  Database,
  Network,
  Cpu,
  Server,
  HardDrive,
  ShieldCheck,
  Cloud,
} from 'lucide-react';

/**
 * Official brand & technology icon renderer.
 * Uses react-icons (Simple Icons / FontAwesome / VS Code) for authentic logos
 * and Lucide icons for abstract CS & cloud sub-concepts.
 */
export function TechIcon({ iconKey, className = 'w-7 h-7' }) {
  switch (iconKey) {
    case 'java':
      return <FaJava className={`${className} text-[#f89820]`} />;
    case 'c':
      return <SiC className={`${className} text-[#659ad2]`} />;
    case 'html5':
      return <SiHtml5 className={`${className} text-[#e34f26]`} />;
    case 'css3':
      return <SiCss className={`${className} text-[#1572b6]`} />;
    case 'javascript':
      return <SiJavascript className={`${className} text-[#f7df1e]`} />;
    case 'bootstrap':
      return <SiBootstrap className={`${className} text-[#7952b3]`} />;
    case 'nodejs':
      return <SiNodedotjs className={`${className} text-[#339933]`} />;
    case 'express':
      return <SiExpress className={`${className} text-slate-200`} />;
    case 'ejs':
      return <SiEjs className={`${className} text-[#b4ca65]`} />;
    case 'mongodb':
      return <SiMongodb className={`${className} text-[#47a248]`} />;
    case 'mysql':
      return <SiMysql className={`${className} text-[#4479a1]`} />;
    case 'mongoose':
      return <SiMongoose className={`${className} text-[#e0483e]`} />;
    case 'git':
      return <SiGit className={`${className} text-[#f05032]`} />;
    case 'github':
      return <SiGithub className={`${className} text-slate-100`} />;
    case 'vscode':
      return <VscVscode className={`${className} text-[#007acc]`} />;
    case 'intellij':
      return <SiIntellijidea className={`${className} text-[#fe315d]`} />;
    case 'aws':
      return <FaAws className={`${className} text-[#ff9900]`} />;
    case 'docker':
      return <SiDocker className={`${className} text-[#2496ed]`} />;
    case 'dsa':
      return <Binary className={`${className} text-cyan-400`} />;
    case 'oop':
      return <Boxes className={`${className} text-violet-400`} />;
    case 'problemSolving':
      return <Lightbulb className={`${className} text-amber-400`} />;
    case 'dbms':
      return <Database className={`${className} text-blue-400`} />;
    case 'networks':
      return <Network className={`${className} text-emerald-400`} />;
    case 'os':
      return <Cpu className={`${className} text-indigo-400`} />;
    case 'ec2':
      return <Server className={`${className} text-orange-400`} />;
    case 's3':
      return <HardDrive className={`${className} text-amber-400`} />;
    case 'iam':
      return <ShieldCheck className={`${className} text-rose-400`} />;
    case 'cloud':
      return <Cloud className={`${className} text-sky-400`} />;
    default:
      return <Boxes className={`${className} text-blue-400`} />;
  }
}

export function SocialLogo({ id, className = 'w-6 h-6' }) {
  switch (id) {
    case 'github':
      return <SiGithub className={className} />;
    case 'linkedin':
      return <FaLinkedin className={className} />;
    case 'leetcode':
      return <SiLeetcode className={className} />;
    default:
      return null;
  }
}
