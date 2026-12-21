import { getT } from '@gitroom/react/translation/get.translation.service.backend';

export const dynamic = 'force-dynamic';
import { ReactNode } from 'react';
import loadDynamic from 'next/dynamic';
import { AttributionComponent } from '@gitroom/frontend/components/auth/attribution.component';
import { LogoTextComponent } from '@gitroom/frontend/components/ui/logo-text.component';
import { TestimonialComponent } from '@gitroom/frontend/components/auth/testimonial.component';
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
        <div className="smk-auth-card flex flex-col py-[40px] px-[20px] flex-1 lg:w-[600px] lg:flex-none rounded-[12px] p-[12px] bg-newBgColorInner border border-newBorder text-newTextColor">
          <div className="w-full max-w-[440px] mx-auto justify-center gap-[20px] h-full flex flex-col text-newTextColor">
            <div className="smk-auth-logo">
              <LogoTextComponent />
            </div>
            <div className="flex">{children}</div>
          </div>
        </div>
        <div
          className="smk-auth-showcase hidden flex-1 overflow-hidden rounded-[12px] lg:flex"
          style={{
            background:
              'radial-gradient(circle at 16% 16%, rgba(1, 66, 252, 0.9) 0%, rgba(1, 66, 252, 0) 55%), radial-gradient(circle at 86% 84%, rgba(252, 105, 255, 0.45) 0%, rgba(252, 105, 255, 0) 55%), linear-gradient(150deg, #020B3D 0%, #010E57 48%, #020726 100%)',
          }}
        >
          <TestimonialComponent />
        </div>
      </div>
    </MantineWrapper>
  );
}
