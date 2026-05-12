import Head from 'next/head';

function MyApp() {
  return (
    <>
      <Head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter+Tight:ital,wght@0,100..900;1,100..900&family=Roboto+Mono:ital,wght@0,100..700;1,100..700&display=swap" rel="stylesheet"/>
        <link rel="preload" href="/assets/aboutfrontImg.jpg" as="image" />
        <link rel="preload" href="/assets/help.jpg" as="image" />
        <link rel="preload" href="/assets/service.jpg" as="image" />
        <link rel="preload" href="/assets/insight-blog.jpg" as="image" />
        <link rel="preload" href="/assets/contactus.jpg" as="image" />
        {/* Other head elements can go here */}
      </Head>

    
      {/* Your page content */}
      <div>My Awesome App</div>
    </>
  );
}

export default MyApp;