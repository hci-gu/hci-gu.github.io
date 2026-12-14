import Link from 'next/link'
import { Drawer, NativeSelect } from '@mantine/core'
import styled from '@emotion/styled'

import { availableLocales } from '../lib/state'
import Image from 'next/image'
import { isMobile, middleContent, mobile, tablet } from '../lib/utils/layout'
import { useRouter } from 'next/router'
import { localizedPath } from '../lib/utils/locale.mjs'
import { useLocale } from '../lib/utils/use-locale'
import { useAtomValue } from 'jotai'
import { MenuOutlined } from '@ant-design/icons'
import { useDisclosure } from '@mantine/hooks'

const Header = styled.div`
  /* height: 80px; */
  margin-bottom: 40px;
  padding: 16px;
  background: transparent;
  border: 1px solid rgba(0, 0, 0, 0.1);
  display: flex;
  justify-content: space-between;
  align-items: center;
`

const Links = styled.div`
  display: flex;
  ${middleContent()}

  justify-content: space-evenly;
  align-items: center;

  ${mobile()} {
    display: none;
  }
`

const MobileMenu = styled.div`
  display: none;

  border: 1px solid rgba(0, 0, 0, 0.1);

  ${mobile()} {
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: center;
    width: 44px;
    height: 44px;
  }
`

const MobileMenuContent = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
  width: 100%;
  height: 100%;

  justify-content: center;
  align-items: center;
`

const MobileMenuLink = styled.a`
  ${({ isActive }) => isActive && `font-weight: bold;`}

  text-decoration: underline;
`

const GULogo = styled(Link)`
  ${mobile()} {
    display: none;
  }
`

const StyledLink = styled.a`
  border: 1px solid rgba(0, 0, 0, 0.1);
  padding: 4px 16px;
  border-radius: 32px;

  ${({ isActive }) =>
    isActive &&
    `
    font-weight: bold;
    border-color: black;
  `}

  :hover {
    background: rgba(0, 0, 0, 0.1);
    text-decoration: underline;
  }

  ${mobile()} {
    display: none;
  }
`

const routes = [
  {
    href: '/',
    label: {
      en: 'Home',
      sv: 'Hem',
    },
  },
  {
    href: '/appademin',
    label: {
      en: 'Appademin',
      sv: 'Appademin',
    },
  },
  {
    href: '/education',
    label: {
      en: 'Education',
      sv: 'Utbildning',
    },
  },
  {
    href: '/projects',
    label: {
      en: 'Projects',
      sv: 'Projekt',
    },
  },
  {
    href: '/people',
    label: {
      en: 'People',
      sv: 'Team',
    },
  },
  {
    href: '/publications',
    label: {
      en: 'Publications',
      sv: 'Publikationer',
    },
  },
]

const Menu = () => {
  const [opened, { open, close }] = useDisclosure(false)

  const router = useRouter()
  const language = useLocale()
  const locale = language === 'sv' ? 'sv' : 'en'
  const currentPath = localizedPath(router.asPath.split(/[?#]/)[0], 'en-US').replace(/\/$/, '') || '/'

  return (
    <Header>
      <>
        <GULogo href="https://gu.se" target="_blank">
          <Image
            src="/img/gu_logo.svg"
            alt="Gothenburg university logotype"
            width={38}
            height={38}
          />
        </GULogo>
        <MobileMenu onClick={open}>
          <MenuOutlined />
        </MobileMenu>
        <Drawer
          opened={opened}
          onClose={close}
          title={locale == 'sv' ? 'Sidor' : 'Pages'}
        >
          <MobileMenuContent>
            {routes.map((route) => (
              <MobileMenuLink
                key={route.href}
                isActive={route.href === currentPath}
                onClick={() => close()}
                href={localizedPath(route.href, language)}
              >
                {route.label[locale]}
              </MobileMenuLink>
            ))}
          </MobileMenuContent>
        </Drawer>
      </>
      <Links>
        {routes.map((route) => (
          <StyledLink key={route.href} isActive={route.href === currentPath} href={localizedPath(route.href, language)}>
            {route.label[locale]}
          </StyledLink>
        ))}
      </Links>
      <div>
        <NativeSelect
          w={128}
          data={availableLocales}
          value={language}
          radius="xl"
          onChange={(e) => {
            // Load the exported document, including its language metadata.
            window.location.assign(localizedPath(router.asPath, e.target.value))
          }}
        />
      </div>
    </Header>
  )
}

export default Menu
