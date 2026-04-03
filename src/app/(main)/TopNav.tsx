import { Row, ThemeButton } from '@umami/react-zen';
import { LanguageButton } from '@/components/input/LanguageButton';
import { ProfileButton } from '@/components/input/ProfileButton';

export function TopNav() {
  return (
    <Row
      position="absolute"
      top="0"
      alignItems="center"
      justifyContent="flex-end"
      paddingY="2"
      paddingX="3"
      paddingRight="5"
      width="100%"
      style={{
        position: 'sticky',
        top: 0,
        backdropFilter: 'blur(12px)',
        WebkitBackdropFilter: 'blur(12px)',
        backgroundColor: 'color-mix(in srgb, var(--base-color-2), transparent 20%)',
      }}
      zIndex={1}
    >
      <Row
        alignItems="center"
        justifyContent="flex-end"
        borderRadius
        style={{
          backgroundColor: 'color-mix(in srgb, var(--background-color), transparent 40%)',
          backdropFilter: 'blur(8px)',
          WebkitBackdropFilter: 'blur(8px)',
        }}
      >
        <ThemeButton />
        <LanguageButton />
        <ProfileButton />
      </Row>
    </Row>
  );
}
