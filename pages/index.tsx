import Head from 'next/head';
import Link from 'next/link';
import Image from 'next/image';
import styles from '../styles/Home.module.css'; // Assuming you might use a module for some styles

export default function Home() {
  return (
    <>
      <Head>
        <title>Volunteer Management System</title>
        <meta name="description" content="Find and manage volunteer opportunities" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <header className={styles.header}>
        <div className={styles.container}>
          <div className={styles.logo}>Selflessly</div> {/* Replace with your logo */}
          <nav className={styles.nav}>
            <Link href="/">Home</Link>
            <Link href="/opportunities">Opportunities</Link>
            <Link href="/dashboard">Dashboard</Link>
            <Link href="/login" className={styles.loginButton}>Login</Link> {/* Add a distinct class for the login button */}
          </nav>
        </div>
      </header>

      <main>
        <section className={styles.heroSection}>
          <div className={styles.container}>
            <div className={styles.heroContent}>
              <h1 className={styles.heroTitle}>
                Volunteer with <span className={styles.highlight}>simplicity</span>.
              </h1>
              <p className={styles.heroSubtitle}>
                Find meaningful opportunities to give back to your community, easily manage your volunteering activities, and track your impact.
              </p>
              <Link href="/opportunities" className={styles.ctaButton}>
                Find Opportunities
              </Link>
            </div>
            {/* Optional: Add an image or illustration next to the text */}
            <div className={styles.heroImage}>
              {/* Replace with a relevant image */}
              <Image src="/placeholder-hero.png" alt="Volunteering" width={500} height={400} />
            </div>
          </div>
        </section>

        <section className={styles.opportunitiesSection}>
          <div className={styles.container}>
            <h2>Browse Volunteer Opportunities</h2>
            {/* This section will later display a preview of opportunities */}
            <p>Explore a variety of ways to make a difference in your local area and beyond.</p>
            {/* You can add a component here to display featured opportunities */}
            {/* Example: <FeaturedOpportunities /> */}
            <Link
              href="https://vercel.com/new?utm_source=create-next-app&utm_medium=default-template&utm_campaign=create-next-app"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Image
                className={styles.logo}
                src="/vercel.svg"
                alt="Next.js logo" // Keep this as a placeholder or replace
                width={180} // Adjust size as needed
                height={38} // Adjust size as needed
                priority // Consider if priority is needed here
              />
              View All Opportunities
            </Link>
          </div>
        </section>

        {/* Add more sections here as needed, e.g., Testimonials, How it Works */}

      </main>

      <footer className={styles.footer}>
        <div className={styles.container}>
          <p>&copy; 2023 Your Community Task System. All rights reserved.</p>
          {/* Add footer links here */}
        </div>
      </footer>
    </>
  );
}

            href="https://nextjs.org?utm_source=create-next-app&utm_medium=default-template&utm_campaign=create-next-app"
            target="_blank"
            rel="noopener noreferrer"
          >
            <Image
              aria-hidden
              src="/globe.svg"
              alt="Globe icon"
              width={16}
              height={16}
            />
            Go to nextjs.org →
          </a>
        </footer>
      </div>
    </>
  );
}
