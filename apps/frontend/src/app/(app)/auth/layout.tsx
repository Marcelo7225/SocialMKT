import { getT } from '@gitroom/react/translation/get.translation.service.backend';

export const dynamic = 'force-dynamic';
import { ReactNode } from 'react';
import loadDynamic from 'next/dynamic';
import { AttributionComponent } from '@gitroom/frontend/components/auth/attribution.component';
import { LogoTextComponent } from '@gitroom/frontend/components/ui/logo-text.component';
import { MantineWrapper } from '@gitroom/react/helpers/mantine.wrapper';
import { Toaster } from '@gitroom/react/toaster/toaster';
const ReturnUrlComponent = loadDynamic(() => import('./return.url.component'));
export default async function AuthLayout({
  children,
}: {
  children: ReactNode;
}) {
  const t = await getT();

  return (
    <MantineWrapper>
      <Toaster />
      <div className="smk-auth bg-newBgColor flex flex-1 p-[12px] gap-[12px] min-h-screen w-screen text-newTextColor">
        {/*<style>{`html, body {overflow-x: hidden;}`}</style>*/}
        <ReturnUrlComponent />
        <AttributionComponent />
        <div className="flex flex-col py-[40px] px-[20px] flex-1 lg:w-[600px] lg:flex-none rounded-[12px] p-[12px] bg-newBgColorInner border border-newBorder text-newTextColor">
          <div className="w-full max-w-[440px] mx-auto justify-center gap-[20px] h-full flex flex-col text-newTextColor">
            <LogoTextComponent />
            <div className="flex">{children}</div>
          </div>
        </div>
        <div
          className="hidden flex-1 items-center justify-center overflow-hidden rounded-[12px] lg:flex"
          style={{
            background:
              'radial-gradient(circle at 18% 22%, rgba(1, 66, 252, 0.88) 0%, transparent 56%), radial-gradient(circle at 82% 80%, rgba(45, 251, 183, 0.62) 0%, transparent 54%), linear-gradient(135deg, #010E57 0%, #0128A8 52%, #016852 100%)',
          }}
        >
          <img
            src="/brand/socialmkt/socialmkt-horizontal-blanco.png"
            alt="SocialMKT"
            style={{
              width: 300,
              height: 'auto',
              objectFit: 'contain',
              filter: 'drop-shadow(0 10px 28px rgba(1, 14, 87, 0.45))',
            }}
          />
        </div>
      </div>
    </MantineWrapper>
  );
}
