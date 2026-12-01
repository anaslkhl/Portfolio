import type { IconId } from './types'
import javaLogo from '../../assets/technolohies/java.svg'
import angularLogo from './logos/angular.svg'
import dockerLogo from './logos/docker.svg'
import gitLogo from './logos/git.svg'
import hibernateLogo from './logos/hibernate.svg'
import javascriptLogo from './logos/javascript.svg'
import laravelLogo from './logos/laravel.svg'
import linuxLogo from './logos/linux.svg'
import mongodbLogo from './logos/mongodb.svg'
import mysqlLogo from './logos/mysql.svg'
import nextjsLogo from './logos/nextdotjs.svg'
import phpLogo from './logos/php.svg'
import postgresqlLogo from './logos/postgresql.svg'
import reactLogo from './logos/react.svg'
import redisLogo from './logos/redis.svg'
import springLogo from './logos/spring.svg'
import springBootLogo from './logos/springboot.svg'
import tailwindLogo from './logos/tailwindcss.svg'
import typescriptLogo from './logos/typescript.svg'

interface BrandIconProps {
  icon: IconId
  className?: string
}

const logoSources: Partial<Record<IconId, string>> = {
  java: javaLogo,
  spring: springLogo,
  springcore: springLogo,
  springboot: springBootLogo,
  php: phpLogo,
  laravel: laravelLogo,
  react: reactLogo,
  nextjs: nextjsLogo,
  angular: angularLogo,
  typescript: typescriptLogo,
  tailwind: tailwindLogo,
  javascript: javascriptLogo,
  postgresql: postgresqlLogo,
  mysql: mysqlLogo,
  mongodb: mongodbLogo,
  redis: redisLogo,
  jpa: hibernateLogo,
  docker: dockerLogo,
  linux: linuxLogo,
  git: gitLogo,
}

export default function BrandIcon({ icon, className = 'kd-brand-icon' }: BrandIconProps) {
  const logo = logoSources[icon]

  if (logo) {
    return (
      <img
        aria-hidden="true"
        alt=""
        className={`${className} kd-brand-icon--asset`}
        draggable={false}
        src={logo}
      />
    )
  }

  if (icon === 'security') {
    return (
      <svg aria-hidden="true" focusable="false" viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.35" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 2.6 20 5.5v5.8c0 5-3.2 8.3-8 10.1-4.8-1.8-8-5.1-8-10.1V5.5l8-2.9Z" />
        <path d="M9 12.1 11.2 14.4 15.4 10" />
        <path d="M7.4 8.2h9.2" opacity=".55" />
      </svg>
    )
  }

  if (icon === 'architecture') {
    return (
      <svg aria-hidden="true" focusable="false" viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round">
        <rect x="8.6" y="2.4" width="6.8" height="5" rx="1" />
        <rect x="2.2" y="16.6" width="6.8" height="5" rx="1" />
        <rect x="15" y="16.6" width="6.8" height="5" rx="1" />
        <path d="M12 7.4v4.2M5.6 16.6v-2.8c0-1.5 1.2-2.2 2.7-2.2h7.4c1.5 0 2.7.7 2.7 2.2v2.8" />
        <path d="M10.6 13.4h2.8" opacity=".6" />
      </svg>
    )
  }

  return (
    <svg aria-hidden="true" focusable="false" viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 1.8 14.2 8l6.2 2.2-6.2 2.2L12 18.6 9.8 12.4 3.6 10.2 9.8 8 12 1.8Z" />
      <circle cx="18.4" cy="18.2" r="2.1" />
      <circle cx="5.5" cy="18.5" r="1.6" />
      <path d="M12.4 13.2c1.7 1.1 3.1 2.1 4.4 3.4M10.8 13.3c-1.4 1-2.6 2.1-3.7 3.4" opacity=".7" />
    </svg>
  )
}
