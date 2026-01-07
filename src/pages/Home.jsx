import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Header from '../components/Header'
import Chatbot from '../components/Chatbot'

export default function Home() {
  const navigate = useNavigate()
  const [searchQuery, setSearchQuery] = useState('')

  const handleSearch = (e) => {
    e.preventDefault()
    if (searchQuery.trim()) {
      navigate(`/map?q=${encodeURIComponent(searchQuery.trim())}`)
    }
  }

  const destinations = [
    { name: 'Paris', groups: 12, image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDm3ptvJI2GGNuEyuHBYBQeKQ4OpPcKmDbE4JkFG_jOieVBKMh3bu8YMJnQ-8--qsGUrBY0JvlYekPFw85poQwWQotQX_TKe7h56ZnJRLAU0d9pZeSKsOmOpcR2htmvrNDCTf1hreowW3VBY2TMA5nZ5iTS41fRfOsrFL7dVsBXpfEDTmx1cX4KbojfuczVdKmT4AU3dNpyn5no5U23jad3DzuhKOn-LYz6LbR9_XeRiLM_KMgoFr-5qOdy_wYVve4srWwbFV9xcQ4' },
    { name: 'Tokyo', groups: 8, image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD1dPEV29Vc349A9alt-Smy8FmOGlouxQuTfvz7HWO_DFkHOT8B7U957m9DrH9_Me6me9cbySimTHYIQFo-74ttiD-BAuqYHeXwxQ12EbCsRqtFfpHUftmyIrUSZdYgWu8F2TidATey1v1xDsNZmkutRnCYW4qrBOfU2KHeRtHSqUXEr3uDtgLkHIpwt07DHJ918DMHc43YafxFjI-17S_OtMCcRoXGGiBCM2MupN8Kxs220eeiRLRffrPXdcFEHU9sDfxw7RGat5g' },
    { name: 'Delhi', groups: 15, image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDfevEq-er7J3a1q4AhAcTHbeCJtID2FymKW09O8iL0VcpRg2VGhRM6Oe4MUphS_q69bTSPy-dxjm1Y109AkHOE7W5nyjW_iLoxpio55KiasBgYy2pDobit7irgZ_XJw7BNZ2nEXDP97dRFWYAWGtL4XeHeSQkAgpRW_CFi4VHYYcIvyckULhYvV51CrF6UQRVHuIovzamvny_nYKPvnwSxlrhcgOhKo682jd8Rp4EgBHu8zZH5IWwsEMVnXmtLB_0iP-Mb70u7Yq0' },
    { name: 'New York', groups: 10, image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCWbcCTM0gSU-EN4yPJ5jdJsW3eLCA4rep8X9ZLnr9mcIiK_v8gGRs4l8DSd5zGkR8sg1wUTPeBove0hJQO67NMoR_l5zjkO1ExuuZchzahm-0QbHw_Wl3QV_aI-dkbrSZIDGGhpzBrETG72fDsM4vCwt5sFlJ5SB1knwiUWDgXyZYInUhYnd-0JIKuMnv6FIwjXG1c48yAdo7n9uG8Pqz07vKarShclCWgDCUwzkwZPHhpyDB4KQjWkmEGZIPRf0crx7OjANLxzfg' },
    { name: 'Bali', groups: 20, image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDJO_x1iUftSxzE6ryN14U-uimzhIUXJzVRCXOxVhi9emLnsvnMlb5Cw_kc6By2-i8qvlMKhV6y9EnGSEu-D5dLKkFHt0npS0CzXFbyDYMPUsip6EI31wyBQ_RBhpV9AL-icjbkDwRuTgzs5dAxqxaD6_Gh7kgs5-rCPdVItg--ZtcflQTRJ0rXsOKVi9_LN4QvLiJ5Zta1Xlpt0V7NAyYYkJ1LT4Wgbq5fR_NY6xW1mhYQw9m859m4XJkSJqjYbL_ng0-de5SwvzE' }
  ]

  const stories = [
    {
      name: "Sarah's Adventure",
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDRwYNb6Ixc4Pt8DU8G8PyK4oDlL4cYmMyovTHe2KhP-NbHjc_YUznpQtsxUnBF0LwasKOoPUtPl3OendXgjac5SQLmkKsxS0Gy7fYV1TQeL4eOMRejvQfZtHjb_g5g0bvE4DLpUGxRNK7Ulp-m7tsE2jpNRPNx4RaDbP9jcT-yJ7bi8I7pFUmbDP4CTSdXr1rjwgJqEYBX_k3Zg9-PDsXFukEERd-_dxjeD3P8apPlqFR4sguXXIM7nG9QQ1vYOmv9hCa8TEMKFtA',
      quote: "I met amazing people and explored the hidden gems of Italy. GlobeMates made it possible!"
    },
    {
      name: "Mark's Journey",
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAaKgOWlCSe7sO1WP1qxxweA0C49eBpI6-Vdl6eMLfEJiQeIZZCUNY4gkmQCHZrmLvhXzXJujBq4nftPDMgDDWCBS1h8MIrNoniHtAr031s9qnDvvdvsgDewmrnFjneUbf0Wh3nkFe0VOriPWJNUsf7ol2kVSddfO9m1Mx2Nod-1gmfCw1zzdQw0j-PgoeZEstKwmRGMI5vlGnkDK8ubQTVpdmAl_TzXvGMgYqeoePA_m4s9578UqPY9bE1-LitGA_FVME-7J6HuEU',
      quote: "GlobeMates made it easy to find a group for my solo trip to Southeast Asia. I felt safe and had a blast."
    },
    {
      name: "Emily's Experience",
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAo1x3kiTGSOg2PCcfDN5KozwDfsONSQ4Lh7rJT8-YRev9meMwSCEiSDynP17voXXk5GTe74ALmZ7yd6GwLioaoKMrL0Ngvf7cCVSiy_bcGQKqxKUeDd8A5fN2Q35QISpQ-q2G7ZfNMLeyJdSAKWAywugNYP8hMo7StKrrytyAZ_6DJFDywVKrpdHAr9R5wa3T9XKpNcsDYGUYm4ooqbGi6rX8rH_yL-BdvTAYodGq3960axdKwY_zwh069mvNRD1tu34LmCsR9b8U',
      quote: "I had the best time traveling with my GlobeMates group in South America. The planning was seamless."
    }
  ]

  return (
    <div className="relative flex min-h-screen w-full flex-col overflow-x-hidden">
      <Header />

      <main className="flex-grow">
        {/* Hero Section */}
        <section
          className="relative flex min-h-[60vh] items-center justify-center bg-cover bg-center py-20 text-center text-white"
          style={{
            backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.3) 0%, rgba(0, 0, 0, 0.6) 100%), url("https://lh3.googleusercontent.com/aida-public/AB6AXuDeNd0MSipdVlCUUqKhPvdwK9Kv3w18_PcGcrI5qP6HbYHsjiEzaBouCU051hfgVyaZpnwBflvUzpC4XElXrpJATGNvGxumj60uorE9vtlExI-OHaOOv-q8ahvlBFFC648rdbYR37ZOXKcXU5JrSiYwABG8DzztV8DdbyoGKxXMesodFIhoDstzyR_n_iPiY_3VXxi_rNLM3iJoAEknYW1m76VVtdrmEunRlVNVbkB4sOIMV4dBNBxrreq8OeN4V4TnB8d1SVZToOY")`
          }}
        >
          <div className="absolute inset-0 z-0 opacity-20"></div>
          <div className="relative z-10 mx-auto max-w-3xl px-4">
            <h1 className="text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl md:text-6xl">
              Travel Together, Explore Further
            </h1>
            <p className="mt-4 text-lg text-white/90">
              Find your perfect travel group and embark on unforgettable adventures.
            </p>
            <div className="mt-8 mx-auto max-w-xl">
              <form className="relative" onSubmit={handleSearch}>
                <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-text-muted-light">
                  travel_explore
                </span>
                <input
                  id="destination-search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full rounded-full border-2 border-transparent bg-white/90 py-4 pl-12 pr-32 text-base text-text-light placeholder-text-muted-light shadow-lg focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/50"
                  placeholder="Enter a destination, e.g., 'Paris'"
                  type="text"
                />
                <button
                  className="absolute right-2 top-1/2 -translate-y-1/2 rounded-full bg-primary px-6 py-2.5 text-base font-bold text-white shadow-md transition-transform duration-200 hover:scale-105"
                  type="submit"
                >
                  Search
                </button>
              </form>
            </div>
          </div>
        </section>

        {/* How It Works Section */}
        <section id="how-it-works" className="py-16 sm:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">How It Works</h2>
              <p className="mt-4 text-lg text-text-muted-light dark:text-text-muted-dark">
                Your next adventure is just three steps away.
              </p>
            </div>
            <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-3">
              <div className="rounded-xl border border-border-light bg-card-light p-8 text-center shadow-sm dark:border-border-dark dark:bg-card-dark hover:shadow-md transition-shadow">
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 text-primary dark:bg-primary/20">
                  <span className="material-symbols-outlined text-4xl">explore</span>
                </div>
                <h3 className="mt-6 text-xl font-bold">Choose Destination</h3>
                <p className="mt-2 text-base text-text-muted-light dark:text-text-muted-dark">
                  Select from countless destinations and find the perfect time to go.
                </p>
              </div>
              <div className="rounded-xl border border-border-light bg-card-light p-8 text-center shadow-sm dark:border-border-dark dark:bg-card-dark hover:shadow-md transition-shadow">
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 text-primary dark:bg-primary/20">
                  <span className="material-symbols-outlined text-4xl">group_add</span>
                </div>
                <h3 className="mt-6 text-xl font-bold">Join a Group</h3>
                <p className="mt-2 text-base text-text-muted-light dark:text-text-muted-dark">
                  Connect with like-minded travelers who share your passion for adventure.
                </p>
              </div>
              <div className="rounded-xl border border-border-light bg-card-light p-8 text-center shadow-sm dark:border-border-dark dark:bg-card-dark hover:shadow-md transition-shadow">
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 text-primary dark:bg-primary/20">
                  <span className="material-symbols-outlined text-4xl">flight_takeoff</span>
                </div>
                <h3 className="mt-6 text-xl font-bold">Explore Together</h3>
                <p className="mt-2 text-base text-text-muted-light dark:text-text-muted-dark">
                  Create lasting memories as you explore the world with your new friends.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Popular Destinations Section */}
        <section id="destinations" className="bg-background-light py-16 dark:bg-background-dark sm:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Popular Destinations</h2>
              <p className="mt-4 text-lg text-text-muted-light dark:text-text-muted-dark">
                Discover where GlobeMates are heading to next.
              </p>
            </div>
            <div className="mt-12 grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-3 lg:grid-cols-5 xl:gap-x-8">
              {destinations.map((dest) => (
                <div key={dest.name} className="group relative cursor-pointer" onClick={() => navigate(`/map?q=${encodeURIComponent(dest.name)}`)}>
                  <div className="aspect-w-1 aspect-h-1 w-full overflow-hidden rounded-lg bg-gray-200">
                    <img
                      alt={dest.name}
                      className="h-full w-full object-cover object-center transition-transform duration-300 group-hover:scale-110"
                      src={dest.image}
                    />
                  </div>
                  <div className="mt-4 flex justify-between">
                    <div>
                      <h3 className="text-base font-bold">
                        <a href="#" className="hover:text-primary transition-colors">{dest.name}</a>
                      </h3>
                      <p className="mt-1 text-sm text-text-muted-light dark:text-text-muted-dark">{dest.groups} groups</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Community Stories Section */}
        <section id="stories" className="py-16 sm:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Community Stories</h2>
              <p className="mt-4 text-lg text-text-muted-light dark:text-text-muted-dark">
                Real adventures from our amazing community.
              </p>
            </div>
            <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
              {stories.map((story) => (
                <div
                  key={story.name}
                  className="flex flex-col items-center rounded-xl bg-card-light p-8 text-center shadow-sm dark:bg-card-dark hover:shadow-md transition-shadow"
                >
                  <img alt={story.name} className="h-24 w-24 rounded-full object-cover" src={story.image} />
                  <blockquote className="mt-6">
                    <p className="text-base text-text-muted-light dark:text-text-muted-dark">"{story.quote}"</p>
                  </blockquote>
                  <footer className="mt-4">
                    <p className="text-base font-bold">{story.name}</p>
                  </footer>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-border-light bg-background-light dark:border-border-dark dark:bg-background-dark">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="flex flex-col items-center justify-between gap-8 md:flex-row">
            <div className="flex flex-col items-center gap-4 md:items-start">
              <div className="flex items-center gap-3">
                <svg className="h-8 w-8 text-primary" fill="none" viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
                  <path d="M42.4379 44C42.4379 44 36.0744 33.9038 41.1692 24C46.8624 12.9336 42.2078 4 42.2078 4L7.01134 4C7.01134 4 11.6577 12.932 5.96912 23.9969C0.876273 33.9029 7.27094 44 7.27094 44L42.4379 44Z" fill="currentColor"></path>
                </svg>
                <h2 className="text-xl font-bold">Glovaas</h2>
              </div>
              <p className="text-sm text-text-muted-light dark:text-text-muted-dark">© 2024 Glovaas. All rights reserved.</p>
            </div>
            <div className="flex flex-wrap justify-center gap-x-6 gap-y-4 md:justify-end">
              <a className="text-sm font-medium text-text-muted-light hover:text-primary dark:text-text-muted-dark dark:hover:text-primary transition-colors" href="#about">About</a>
              <a className="text-sm font-medium text-text-muted-light hover:text-primary dark:text-text-muted-dark dark:hover:text-primary transition-colors" href="#blog">Blog</a>
              <a className="text-sm font-medium text-text-muted-light hover:text-primary dark:text-text-muted-dark dark:hover:text-primary transition-colors" href="#contact">Contact</a>
              <a className="text-sm font-medium text-text-muted-light hover:text-primary dark:text-text-muted-dark dark:hover:text-primary transition-colors" href="#terms">Terms</a>
              <a className="text-sm font-medium text-text-muted-light hover:text-primary dark:text-text-muted-dark dark:hover:text-primary transition-colors" href="#privacy">Privacy</a>
            </div>
          </div>
        </div>
      </footer>

      <Chatbot />
    </div>
  )
}

