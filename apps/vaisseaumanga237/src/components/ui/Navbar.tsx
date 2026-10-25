import Link from 'next/link';
import { getProfile } from '@/lib/auth';
import { isAdmin } from '@/lib/roles';

export async function Navbar() {
  const profile = await getProfile();
  const isNft = profile?.subscription_tier === 'nft';

  return (
    <nav className="vm-nav" style={{
      background: '#111',
      borderBottom: '2px solid rgba(249,115,22,0.3)',
      boxShadow: '0 0 15px rgba(249,115,22,0.1)',
      position: 'sticky',
      top: 0,
      zIndex: 40,
    }}>
      <div className="vm-nav-inner" style={{
        maxWidth: '1200px',
        margin: '0 auto',
        padding: '0 20px',
        height: '56px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
      }}>
        <Link href="/" className="vm-brand" style={{
          fontWeight: 'bold',
          fontSize: '1.1rem',
          color: '#f97316',
          textDecoration: 'none',
          textShadow: '0 0 10px rgba(249,115,22,0.5)',
          letterSpacing: '3px',
        }}>
          VAISSEAU MANGA 237
        </Link>

        <input type="checkbox" id="vm-nav-toggle" className="vm-nav-toggle" aria-label="Ouvrir le menu" />
        <label htmlFor="vm-nav-toggle" className="vm-burger" aria-hidden="true"><span /><span /></label>

        <div className="vm-nav-links" style={{ display: 'flex', alignItems: 'center', gap: '24px', fontSize: '0.875rem' }}>
          <Link href="/galerie" style={{ color: '#aaa', textDecoration: 'none' }}
            className="hover:text-white transition-colors">Découvrez nos travaux</Link>
          <Link href="/aide" style={{ color: '#aaa', textDecoration: 'none' }}
            className="hover:text-white transition-colors">Aide</Link>

          {profile ? (
            <>
              {isNft && (
                <Link href="/manga" style={{ color: '#aaa', textDecoration: 'none' }}
                  className="hover:text-white transition-colors">Manga</Link>
              )}
              {isAdmin(profile.role) && (
                <Link href="/admin" style={{ color: '#aaa', textDecoration: 'none' }}
                  className="hover:text-white transition-colors">Admin</Link>
              )}
              <Link href="/compte" style={{
                color: '#f97316',
                textDecoration: 'none',
                fontWeight: 600,
                textShadow: '0 0 8px rgba(249,115,22,0.4)',
              }}>
                {profile.pseudo}
              </Link>
            </>
          ) : (
            <>
              <Link href="/auth/login" style={{ color: '#aaa', textDecoration: 'none' }}
                className="hover:text-white transition-colors">Connexion</Link>
              <Link href="/auth/register" className="vm-nav-cta" style={{
                background: 'transparent',
                border: '1.5px solid #f97316',
                color: '#f97316',
                padding: '6px 16px',
                borderRadius: '20px',
                textDecoration: 'none',
                fontWeight: 600,
                fontSize: '0.82rem',
                transition: 'background 0.2s, box-shadow 0.2s',
              }}>
                S&apos;inscrire
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}
