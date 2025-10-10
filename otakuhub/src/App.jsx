import React, { useState, useEffect } from 'react';

// --- ICONS (SVG components) ---
const StarIcon = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path fillRule="evenodd" d="M10.788 3.21c.448-1.077 1.976-1.077 2.424 0l2.082 5.007 5.404.433c1.164.093 1.636 1.545.749 2.305l-4.117 3.527 1.257 5.273c.271 1.136-.964 2.033-1.96 1.425L12 18.354 7.373 21.18c-.996.608-2.231-.29-1.96-1.425l1.257-5.273-4.117-3.527c-.887-.76-.415-2.212.749-2.305l5.404-.433 2.082-5.007z" clipRule="evenodd" />
  </svg>
);

const SearchIcon = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z" />
    </svg>
);

const HomeIcon = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 12l8.954-8.955c.44-.439 1.152-.439 1.591 0L21.75 12M4.5 9.5v10.125c0 .621.504 1.125 1.125 1.125H9.75v-4.875c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21h4.125c.621 0 1.125-.504 1.125-1.125V9.75M8.25 21h7.5" />
    </svg>
);

const ChartBarIcon = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M3 13.125C3 12.504 3.504 12 4.125 12h2.25c.621 0 1.125.504 1.125 1.125v6.75C7.5 20.496 6.996 21 6.375 21h-2.25A1.125 1.125 0 013 19.875v-6.75zM9.75 8.625c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125v11.25c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V8.625zM16.5 4.125c0-.621.504-1.125 1.125-1.125h2.25C20.496 3 21 3.504 21 4.125v15.75c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V4.125z" />
    </svg>
);

const TrendingUpIcon = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 18L9 11.25l4.306 4.307a11.95 11.95 0 015.814-5.519l2.74-1.22m0 0l-3.75-.625m3.75.625V3.375" />
    </svg>
);

const CalendarIcon = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 012.25-2.25h13.5A2.25 2.25 0 0121 7.5v11.25m-18 0A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75m-18 0h18M-4.5 12h22.5" />
    </svg>
);

const ArrowLeftIcon = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18" />
  </svg>
);

const GlobeAltIcon = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 21a9.004 9.004 0 008.716-6.747M12 21a9.004 9.004 0 01-8.716-6.747M12 21c2.485 0 4.5-4.03 4.5-9S14.485 3 12 3m0 18c-2.485 0-4.5-4.03-4.5-9S9.515 3 12 3m0 0a8.997 8.997 0 017.843 4.582M12 3a8.997 8.997 0 00-7.843 4.582m15.686 0A11.953 11.953 0 0112 10.5c-2.998 0-5.74-1.1-7.843-2.918m15.686 0A8.959 8.959 0 0121 12c0 .778-.099 1.533-.284 2.253m0 0A17.919 17.919 0 0112 16.5c-3.162 0-6.133-.815-8.716-2.247m0 0A9.015 9.015 0 013 12c0-1.605.42-3.113 1.157-4.418" />
  </svg>
);

const SparklesIcon = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09zM18.259 8.715L18 9.75l-.259-1.035a3.375 3.375 0 00-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 002.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 002.456 2.456L21.75 6l-1.035.259a3.375 3.375 0 00-2.456 2.456zM16.898 20.553L16.5 21.75l-.398-1.197a3.375 3.375 0 00-2.456-2.456L12.75 18l1.197-.398a3.375 3.375 0 002.456-2.456L16.5 14.25l.398 1.197a3.375 3.375 0 002.456 2.456L20.25 18l-1.197.398a3.375 3.375 0 00-2.456 2.456z" />
  </svg>
);

const InformationCircleIcon = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M11.25 11.25l.041-.02a.75.75 0 011.063.852l-.708 2.836a.75.75 0 001.063.853l.041-.021M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-9-3.75h.008v.008H12V8.25z" />
    </svg>
);


// --- HELPER COMPONENTS ---

const LoadingSpinner = () => {
    return (
        <div className="loading-spinner-container">
            <div className="loading-spinner"></div>
        </div>
    );
};

// --- PAGE COMPONENTS ---

const PageWrapper = ({ title, children, showBackButton, onBack }) => (
    <div className="page-wrapper">
        <div className="page-header">
             {showBackButton && (
                <button onClick={onBack} className="back-button">
                    <ArrowLeftIcon className="icon-sm" />
                </button>
            )}
            <h1 className="page-title">{title}</h1>
        </div>
        {children}
    </div>
);

const HomePage = ({ navigate }) => {
    return (
        <div className="home-page">
            <div className="home-hero">
                <h1 className="home-title">
                    Welcome to Your Personal <span className="accent-text">OtakuHub</span>
                </h1>
                <p className="home-subtitle">
                    Discover, rank, and discuss your favorite anime and manga. All powered by the Jikan API.
                </p>
                <div className="home-cta">
                    <button onClick={() => navigate('rankings')} className="button-primary">
                        Get Started
                    </button>
                </div>
            </div>
            <div className="home-features">
                <div className="feature-card">
                    <ChartBarIcon className="feature-icon" />
                    <h3 className="feature-title">Top Content</h3>
                    <p className="feature-description">See what's trending with our up-to-date ranking lists.</p>
                </div>
                <div className="feature-card">
                    <TrendingUpIcon className="feature-icon" />
                    <h3 className="feature-title">Trending Now</h3>
                    <p className="feature-description">See what's popular right now in the anime and manga world.</p>
                </div>
                <div className="feature-card">
                    <CalendarIcon className="feature-icon" />
                    <h3 className="feature-title">Upcoming</h3>
                    <p className="feature-description">Stay up-to-date with the latest releases.</p>
                </div>
            </div>
        </div>
    );
};

const RankingsPage = ({ navigate, contentType }) => {
    const [rankings, setRankings] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [filter, setFilter] = useState('all');
    const [currentPage, setCurrentPage] = useState(1);
    const [hasNextPage, setHasNextPage] = useState(true);

    useEffect(() => {
        setFilter('all');
        setRankings([]);
        setCurrentPage(1);
    }, [contentType]);
    
    useEffect(() => {
        if (currentPage === 1 && rankings.length > 0) {
           setRankings([]);
        }
        const fetchRankings = async () => {
            setLoading(true);
            setError(null);
            try {
                let url = `https://api.jikan.moe/v4/top/${contentType}`;
                let params = `?page=${currentPage}`;
                if (filter === 'airing' && contentType === 'anime') params += '&filter=airing';
                if (filter === 'publishing' && contentType === 'manga') params += '&filter=publishing';
                if (filter === 'novels' && contentType === 'manga') params += '&type=novel';

                const response = await fetch(url + params);
                if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
                const data = await response.json();
                
                const newItems = data.data || [];
                setRankings(prev => {
                    const combined = currentPage === 1 ? newItems : [...prev, ...newItems];
                    return combined.filter((v,i,a)=>a.findIndex(t=>(t.mal_id === v.mal_id))===i);
                });
                setHasNextPage(data.pagination?.has_next_page);
            } catch (e) {
                setError(e.message);
            } finally {
                setLoading(false);
            }
        };
        fetchRankings();
    }, [filter, contentType, currentPage]);
    
    const handleFilterChange = (newFilter) => {
        setFilter(newFilter);
        setCurrentPage(1);
    };

    const handleLoadMore = () => {
        setCurrentPage(prevPage => prevPage + 1);
    };

    const FilterButton = ({ type, label }) => (
        <button
            onClick={() => handleFilterChange(type)}
            className={`filter-button ${filter === type ? 'active' : ''}`}
        >
            {label}
        </button>
    );

    return (
        <PageWrapper title={`Top ${contentType.charAt(0).toUpperCase() + contentType.slice(1)}`}>
            <div className="filter-group">
                <FilterButton type="all" label="Top Overall" />
                {contentType === 'anime' && <FilterButton type="airing" label="Top Airing" />}
                {contentType === 'manga' && (
                    <>
                        <FilterButton type="publishing" label="Top Publishing" />
                        <FilterButton type="novels" label="Top Light Novels" />
                    </>
                )}
            </div>
            {loading && rankings.length === 0 ? <LoadingSpinner /> : error ? <p className="error-message">Error: {error}</p> : (
               <>
                <div className="card-container">
                    <ul className="list-container">
                        {rankings.map((item) => (
                            <li key={item.mal_id} onClick={() => navigate('details', item.mal_id, contentType)} className="ranking-item">
                                <div className="ranking-item-main">
                                    <span className="ranking-number accent-text">{item.rank || '#'}</span>
                                    <img src={item.images.jpg.image_url} alt={item.title} className="ranking-image" />
                                    <div>
                                        <p className="ranking-title">{item.title}</p>
                                        <p className="ranking-meta">{item.type} - {contentType === 'anime' ? `${item.episodes || '?'} eps` : `${item.volumes || '?'} vols`}</p>
                                    </div>
                                </div>
                                <div className="ranking-item-stats">
                                   <div className="score">
                                       <StarIcon className="score-icon" /> {item.score}
                                   </div>
                                   <div className="members">{item.members.toLocaleString()} members</div>
                                </div>
                            </li>
                        ))}
                    </ul>
                </div>
                {hasNextPage && (
                    <div className="load-more-container">
                        <button onClick={handleLoadMore} disabled={loading} className="load-more-button">
                            {loading ? 'Loading...' : 'Load More'}
                        </button>
                    </div>
                )}
               </>
            )}
        </PageWrapper>
    );
};

const TrendingPage = ({ navigate, contentType }) => {
    const [trending, setTrending] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchTrending = async () => {
            setLoading(true);
            setError(null);
            try {
                const url = contentType === 'anime' 
                    ? 'https://api.jikan.moe/v4/seasons/now?limit=24'
                    : 'https://api.jikan.moe/v4/top/manga?filter=bypopularity&limit=24';

                const response = await fetch(url);
                if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
                const data = await response.json();
                const sortedData = data.data.sort((a, b) => b.members - a.members);
                const uniqueData = sortedData.filter((v,i,a)=>a.findIndex(t=>(t.mal_id === v.mal_id))===i)
                setTrending(uniqueData);
            } catch (e) {
                setError(e.message);
            } finally {
                setLoading(false);
            }
        };
        fetchTrending();
    }, [contentType]);

    if (loading) return <PageWrapper title="Trending"><LoadingSpinner /></PageWrapper>;
    if (error) return <PageWrapper title="Trending"><p className="error-message">Error: {error}</p></PageWrapper>;

    const title = contentType === 'anime' ? "Trending This Season" : "Popular Manga";

    return (
        <PageWrapper title={title}>
            <div className="grid-container">
                {trending.map((item) => (
                    <div key={item.mal_id} onClick={() => navigate('details', item.mal_id, contentType)} className="grid-card">
                        <div className="grid-card-image-wrapper">
                            <img src={item.images.jpg.large_image_url} alt={item.title} className="grid-card-image" />
                            <div className="grid-card-overlay"></div>
                            <div className="grid-card-content">
                                <h3 className="grid-card-title">{item.title}</h3>
                                <div className="grid-card-score">
                                    <StarIcon className="score-icon" />
                                    <span>{item.score || 'N/A'}</span>
                                </div>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </PageWrapper>
    );
};

const SearchPage = ({ navigate, contentType }) => {
    const [searchTerm, setSearchTerm] = useState('');
    const [results, setResults] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const [type, setType] = useState('');
    const [status, setStatus] = useState('');
    const [rating, setRating] = useState('');
    const [selectedGenre, setSelectedGenre] = useState('');
    const [currentPage, setCurrentPage] = useState(1);
    const [hasNextPage, setHasNextPage] = useState(false);
    
    useEffect(() => {
        setSearchTerm(''); setType(''); setStatus('');
        setRating(''); setSelectedGenre(''); setResults([]);
        setCurrentPage(1); setHasNextPage(false);
    }, [contentType]);
    
    const commonGenres = [
        { mal_id: 1, name: 'Action' }, { mal_id: 2, name: 'Adventure' }, { mal_id: 4, name: 'Comedy' },
        { mal_id: 8, name: 'Drama' }, { mal_id: 10, name: 'Fantasy' }, { mal_id: 14, name: 'Horror' },
        { mal_id: 7, name: 'Mystery' }, { mal_id: 22, name: 'Romance' }, { mal_id: 24, name: 'Sci-Fi' },
        { mal_id: 36, name: 'Slice of Life' }, { mal_id: 30, name: 'Sports' }, { mal_id: 37, name: 'Supernatural' }
    ];

    useEffect(() => {
        const hasActiveSearch = searchTerm.length >= 3 || type || status || rating || selectedGenre;
        if (!hasActiveSearch) {
            setResults([]);
            setHasNextPage(false);
            return;
        }

        const handleSearch = async (page = 1) => {
            setLoading(true);
            setError(null);

            try {
                let apiUrl = `https://api.jikan.moe/v4/${contentType}?q=${encodeURIComponent(searchTerm)}&page=${page}`;
                if (type) apiUrl += `&type=${type}`;
                if (status) apiUrl += `&status=${status}`;
                if (rating && contentType === 'anime') apiUrl += `&rating=${rating}`;
                if (selectedGenre) apiUrl += `&genres=${selectedGenre}`;

                const response = await fetch(apiUrl);
                if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
                const data = await response.json();
                const newItems = data.data || [];
                setResults(prev => {
                    const combined = page === 1 ? newItems : [...prev, ...newItems];
                    return combined.filter((v,i,a)=>a.findIndex(t=>(t.mal_id === v.mal_id))===i);
                });
                setHasNextPage(data.pagination?.has_next_page);
                setCurrentPage(page);
            } catch (e) {
                setError(e.message);
            } finally {
                setLoading(false);
            }
        };

        const debounceTimeout = setTimeout(() => handleSearch(1), 500);
        return () => clearTimeout(debounceTimeout);
    }, [searchTerm, type, status, rating, selectedGenre, contentType]);
    
    const handleLoadMore = async () => {
        const nextPage = currentPage + 1;
        setLoading(true);
        setError(null);
        try {
            let apiUrl = `https://api.jikan.moe/v4/${contentType}?q=${encodeURIComponent(searchTerm)}&page=${nextPage}`;
            if (type) apiUrl += `&type=${type}`;
            if (status) apiUrl += `&status=${status}`;
            if (rating && contentType === 'anime') apiUrl += `&rating=${rating}`;
            if (selectedGenre) apiUrl += `&genres=${selectedGenre}`;
            
            const response = await fetch(apiUrl);
            if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
            const data = await response.json();
            const newItems = data.data || [];
            setResults(prev => {
                const combined = [...prev, ...newItems];
                return combined.filter((v,i,a)=>a.findIndex(t=>(t.mal_id === v.mal_id))===i);
            });
            setHasNextPage(data.pagination?.has_next_page);
            setCurrentPage(nextPage);
        } catch (e) {
            setError(e.message);
        } finally {
            setLoading(false);
        }
    };

    const hasActiveSearch = searchTerm.length >= 3 || type || status || rating || selectedGenre;

    return (
        <PageWrapper title={`Search for ${contentType.charAt(0).toUpperCase() + contentType.slice(1)}`}>
            <div className="search-input-wrapper">
                <input
                    type="text"
                    placeholder={`Search for ${contentType}...`}
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="search-input"
                />
                <SearchIcon className="search-input-icon" />
            </div>

            <div className="search-filters">
                 {contentType === 'anime' ? (
                     <select value={type} onChange={e => setType(e.target.value)} className="filter-select">
                        <option value="">All Types</option>
                        <option value="tv">TV</option><option value="movie">Movie</option><option value="ova">OVA</option>
                        <option value="special">Special</option><option value="ona">ONA</option><option value="music">Music</option>
                    </select>
                ) : (
                    <select value={type} onChange={e => setType(e.target.value)} className="filter-select">
                        <option value="">All Types</option>
                        <option value="manga">Manga</option><option value="novel">Novel</option><option value="lightnovel">Light Novel</option>
                        <option value="oneshot">One-shot</option><option value="doujin">Doujin</option><option value="manhwa">Manhwa</option>
                        <option value="manhua">Manhua</option>
                    </select>
                )}
                {contentType === 'anime' ? (
                    <select value={status} onChange={e => setStatus(e.target.value)} className="filter-select">
                        <option value="">All Statuses</option>
                        <option value="airing">Airing</option><option value="complete">Finished</option><option value="upcoming">Upcoming</option>
                    </select>
                ) : (
                    <select value={status} onChange={e => setStatus(e.target.value)} className="filter-select">
                        <option value="">All Statuses</option>
                        <option value="publishing">Publishing</option><option value="complete">Finished</option><option value="hiatus">Hiatus</option>
                        <option value="discontinued">Discontinued</option><option value="upcoming">Upcoming</option>
                    </select>
                )}
                <select value={selectedGenre} onChange={e => setSelectedGenre(e.target.value)} className="filter-select">
                    <option value="">All Genres</option>
                    {commonGenres.map(genre => <option key={genre.mal_id} value={genre.mal_id}>{genre.name}</option>)}
                </select>
                {contentType === 'anime' && (
                    <select value={rating} onChange={e => setRating(e.target.value)} className="filter-select">
                        <option value="">All Ratings</option>
                        <option value="g">G - All Ages</option><option value="pg">PG - Children</option><option value="pg13">PG-13 - Teens</option>
                        <option value="r17">R - 17+</option><option value="r">R+</option><option value="rx">Rx</option>
                    </select>
                )}
            </div>

            <div className="search-results-container">
                {loading && results.length === 0 && <LoadingSpinner />}
                {error && <p className="error-message">Error: {error}</p>}
                {!loading && !error && (
                    <>
                        {results.length > 0 ? (
                            <ul className="search-results-list">
                                {results.map(item => (
                                    <li key={item.mal_id} onClick={() => navigate('details', item.mal_id, contentType)} className="search-result-item">
                                        <img src={item.images.jpg.image_url} alt={item.title} className="search-result-image" />
                                        <div>
                                            <h3 className="search-result-title accent-text">{item.title}</h3>
                                            <p className="search-result-meta">{item.type} ({item.year || 'N/A'}) - {contentType === 'anime' ? `${item.episodes || '?'} eps` : `${item.chapters || '?'} ch`}</p>
                                            <p className="search-result-synopsis">{item.synopsis ? item.synopsis.substring(0, 150) + '...' : 'No synopsis available.'}</p>
                                        </div>
                                    </li>
                                ))}
                            </ul>
                        ) : hasActiveSearch ? (
                            <div className="placeholder-message"><p>No results found for your criteria.</p></div>
                        ) : (
                            <div className="placeholder-message"><p>Enter a search term or select a filter to begin.</p></div>
                        )}
                    </>
                )}
            </div>
             {hasNextPage && (
                <div className="load-more-container">
                    <button onClick={handleLoadMore} disabled={loading} className="load-more-button">
                        {loading ? 'Loading...' : 'Load More'}
                    </button>
                </div>
            )}
        </PageWrapper>
    );
};

const UpcomingPage = ({ navigate, contentType }) => {
    const [schedule, setSchedule] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchUpcoming = async () => {
            setLoading(true);
            setError(null);
            try {
                 const url = contentType === 'anime' 
                    ? 'https://api.jikan.moe/v4/seasons/upcoming'
                    : 'https://api.jikan.moe/v4/top/manga?filter=upcoming';

                const response = await fetch(url);
                if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
                const data = await response.json();
                const uniqueData = data.data.filter((v,i,a)=>a.findIndex(t=>(t.mal_id === v.mal_id))===i);
                setSchedule(uniqueData);
            } catch (e) {
                setError(e.message);
            } finally {
                setLoading(false);
            }
        };
        fetchUpcoming();
    }, [contentType]);
    
    if (loading) return <PageWrapper title={`Upcoming ${contentType}`}><LoadingSpinner /></PageWrapper>;
    if (error) return <PageWrapper title={`Upcoming ${contentType}`}><p className="error-message">Error: {error}</p></PageWrapper>;
    
    return (
        <PageWrapper title={`Upcoming ${contentType.charAt(0).toUpperCase() + contentType.slice(1)}`}>
            <div className="card-container">
                <div className="list-container-divided">
                    {schedule.map((item) => (
                        <div key={item.mal_id} onClick={() => navigate('details', item.mal_id, contentType)} className="upcoming-item">
                            <div className="upcoming-date">
                                <p className="accent-text">{item.aired?.string || item.published?.string || 'TBA'}</p>
                            </div>
                            <div className="upcoming-details">
                                <h3 className="upcoming-title">{item.title}</h3>
                                <p className="upcoming-meta">{contentType === 'anime' ? (item.studios?.map(s => s.name).join(', ') || 'Unknown Studio') : (item.authors?.map(a => a.name).join(', ') || 'Unknown Author')}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </PageWrapper>
    );
};

const WebsitesPage = ({ contentType }) => {
    const animeSites = [
        { name: 'Anime Kai', url: 'https://animekai.cc/home', description: 'A popular streaming site for anime.' },
        { name: 'AnimePahe', url: 'https://animepahe.si/', description: 'Offers a wide variety of anime series and movies.' },
        { name: 'Crunchyroll', url: 'https://www.crunchyroll.com/', description: 'Official streaming service with a vast library of anime.' },
    ];

    const mangaSites = [
        { name: 'MangaPark', url: 'https://mangapark.net/', description: 'Read manga online in high quality.' },
        { name: 'Weeb Central', url: 'https://weebcentral.com/', description: 'A community and reader for manga fans.' },
        { name: 'MangaFire', url: 'https://mangafire.to/home', description: 'A modern manga reader with a great user interface.' },
        { name: 'MangaDex', url: 'https://mangadex.org/', description: 'Community-focused manga platform with various languages.' },
        { name: 'BookWalker', url: 'https://global.bookwalker.jp/', description: 'Official digital store for manga and light novels.' },
        { name: 'Netflix', url: 'https://www.netflix.com', description: 'Streaming service that also hosts some anime and manga adaptations.' },
    ];

    const sites = contentType === 'anime' ? animeSites : mangaSites;
    const title = contentType === 'anime' ? 'Where to Watch Anime' : 'Where to Read Manga';

    return (
        <PageWrapper title={title}>
            <div className="websites-grid">
                {sites.map(site => (
                    <a href={site.url} key={site.name} target="_blank" rel="noopener noreferrer" className="website-card">
                        <h3 className="website-title">{site.name}</h3>
                        <p className="website-description">{site.description}</p>
                        <span className="website-url">{site.url}</span>
                    </a>
                ))}
            </div>
        </PageWrapper>
    );
};

const AboutPage = () => {
    const teamMembers = [
      { name: 'Aditya Desai', initials: 'AD' },
      { name: 'Abodh Panchal', initials: 'AP' },
      { name: 'Akarsh Sunil', initials: 'AS' },
      { name: 'Abhishek Chaudhary', initials: 'AC' },
    ];

    return (
        <PageWrapper title="About OtakuHub">
            <div className="about-content">
                <p className="about-description">
                    OtakuHub is a passion project created by a team of dedicated anime and manga enthusiasts. Our goal is to provide a clean, fast, and feature-rich platform for fans to discover, track, and discuss their favorite series.
                </p>
                <h2 className="team-title">Meet the Team</h2>
                <div className="team-grid">
                    {teamMembers.map(member => (
                        <div key={member.name} className="team-member-card">
                            <img
                                src={`https://placehold.co/128x128/EFEFEF/777777?text=${member.initials}`}
                                alt={member.name}
                                className="team-member-avatar"
                            />
                            <h3 className="team-member-name">{member.name}</h3>
                        </div>
                    ))}
                </div>
            </div>
        </PageWrapper>
    );
};

const GeminiFeatureBox = ({ details, contentType }) => {
    const [geminiResponse, setGeminiResponse] = useState('');
    const [geminiLoading, setGeminiLoading] = useState(false);
    const [geminiError, setGeminiError] = useState(null);

    const callGemini = async (prompt) => {
        setGeminiLoading(true);
        setGeminiError(null);
        setGeminiResponse('');
        
        let attempt = 0;
        const maxAttempts = 5;
        const initialDelay = 1000;

        while(attempt < maxAttempts) {
            try {
                const apiKey = ""; // API key will be injected by the environment
                const apiUrl = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-05-20:generateContent?key=${apiKey}`;
                const payload = {
                    contents: [{ parts: [{ text: prompt }] }],
                };

                const response = await fetch(apiUrl, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(payload)
                });

                if (!response.ok) {
                    if (response.status === 429) { 
                         const delay = initialDelay * Math.pow(2, attempt);
                         await new Promise(resolve => setTimeout(resolve, delay));
                         attempt++;
                         continue;
                    }
                    throw new Error(`API call failed with status: ${response.status}`);
                }

                const result = await response.json();
                const text = result.candidates?.[0]?.content?.parts?.[0]?.text;
                if (text) {
                    setGeminiResponse(text);
                } else {
                    throw new Error("No content received from Gemini.");
                }
                break; 
            } catch (error) {
                console.error("Gemini API call error:", error);
                setGeminiError(error.message);
                break; 
            } finally {
                if (attempt >= maxAttempts-1) {
                    setGeminiLoading(false);
                }
            }
        }
        setGeminiLoading(false);

    };

    const handleFindSimilar = () => {
        const genres = details.genres.map(g => g.name).join(', ');
        const prompt = `Based on the ${contentType} "${details.title}" which has the following synopsis: "${details.synopsis}" and genres: ${genres}, recommend three other similar ${contentType}s. For each recommendation, provide a short one-sentence reason why it's similar. Format the response as a numbered list with bolded titles.`;
        callGemini(prompt);
    };

    return (
        <div className="gemini-card">
            <div className="gemini-header">
                <SparklesIcon className="gemini-icon" />
                <h2 className="details-section-title">Ask Gemini</h2>
            </div>
            <div className="gemini-actions">
                <button onClick={handleFindSimilar} disabled={geminiLoading} className="gemini-button">
                    Find Similar Series
                </button>
            </div>

            {geminiLoading && <LoadingSpinner />}
            {geminiError && <p className="error-message">Gemini Error: {geminiError}</p>}
            {geminiResponse && (
                <div className="gemini-response">
                    <pre className="gemini-response-text">{geminiResponse}</pre>
                </div>
            )}
        </div>
    );
};


const DetailsPage = ({ animeId, contentType, onBack }) => {
    const [details, setDetails] = useState(null);
    const [characters, setCharacters] = useState([]);
    const [reviews, setReviews] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        if (!animeId || !contentType) return;
        
        const fetchDetails = async () => {
            setLoading(true);
            setError(null);
            try {
                const [detailsRes, charactersRes, reviewsRes] = await Promise.all([
                    fetch(`https://api.jikan.moe/v4/${contentType}/${animeId}/full`),
                    fetch(`https://api.jikan.moe/v4/${contentType}/${animeId}/characters`),
                    fetch(`https://api.jikan.moe/v4/${contentType}/${animeId}/reviews`)
                ]);

                if (!detailsRes.ok) throw new Error('Failed to fetch details.');
                
                const detailsData = await detailsRes.json();
                const charactersData = charactersRes.ok ? await charactersRes.json() : { data: [] };
                const reviewsData = reviewsRes.ok ? await reviewsRes.json() : { data: [] };

                setDetails(detailsData.data);
                setCharacters(charactersData.data);
                setReviews(reviewsData.data);

            } catch (e) {
                setError(e.message);
            } finally {
                setLoading(false);
            }
        };
        fetchDetails();
    }, [animeId, contentType]);

    if (loading) return <PageWrapper title="" showBackButton onBack={onBack}><LoadingSpinner /></PageWrapper>;
    if (error) return <PageWrapper title="Error" showBackButton onBack={onBack}><p className="error-message">Error: {error}</p></PageWrapper>;
    if (!details) return <PageWrapper title="Not Found" showBackButton onBack={onBack}><p>No details found.</p></PageWrapper>;

    const InfoField = ({ label, value }) => value ? <p><strong>{label}:</strong> {value}</p> : null;

    return (
        <PageWrapper title={details.title_english || details.title} showBackButton onBack={onBack}>
            <div className="details-layout">
                <div className="details-sidebar">
                    <img src={details.images.jpg.large_image_url} alt={details.title} className="details-image" />
                    <div className="details-info-box">
                        <h3 className="details-section-title">Information</h3>
                        <InfoField label="Type" value={details.type} />
                        {contentType === 'anime' ? (
                            <>
                                <InfoField label="Episodes" value={details.episodes} />
                                <InfoField label="Status" value={details.status} />
                                <InfoField label="Aired" value={details.aired?.string} />
                                <InfoField label="Rating" value={details.rating} />
                            </>
                        ) : (
                            <>
                                <InfoField label="Volumes" value={details.volumes} />
                                <InfoField label="Chapters" value={details.chapters} />
                                <InfoField label="Status" value={details.status} />
                                <InfoField label="Published" value={details.published?.string} />
                            </>
                        )}
                    </div>
                </div>

                <div className="details-main">
                    <div className="details-card">
                        <h2 className="details-section-title">Synopsis</h2>
                        <p className="synopsis-text">{details.synopsis || 'No synopsis available.'}</p>
                    </div>

                    <GeminiFeatureBox details={details} contentType={contentType} />
                    
                    {characters.length > 0 && (
                        <div className="details-card">
                            <h2 className="details-section-title">Characters</h2>
                            <div className="character-grid">
                                {characters.slice(0, 8).map(char => (
                                    <div key={char.character.mal_id} className="character-card">
                                        <img src={char.character.images.jpg.image_url} alt={char.character.name} className="character-image" />
                                        <p className="character-name">{char.character.name}</p>
                                        <p className="character-role">{char.role}</p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}

                    <div className="details-card">
                        <h2 className="details-section-title">Reviews</h2>
                        {reviews.length > 0 ? (
                            <div className="review-list">
                                {reviews.slice(0, 3).map(review => (
                                    <div key={review.mal_id} className="review-item">
                                        <div className="review-header">
                                            <img src={review.user.images.jpg.image_url} alt={review.user.username} className="review-user-image" />
                                            <div>
                                                <p className="review-username">{review.user.username}</p>
                                                <p className="review-score">Score: {review.score}/10</p>
                                            </div>
                                        </div>
                                        <p className="review-text">{review.review.substring(0, 200)}...</p>
                                    </div>
                                ))}
                            </div>
                        ) : (
                            <p>No reviews available for this {contentType} yet.</p>
                        )}
                    </div>
                </div>
            </div>
        </PageWrapper>
    );
};


// --- MAIN APP COMPONENT ---

export default function App() {
    const [page, setPage] = useState({ current: 'home', previous: 'home', selectedId: null, selectedContentType: 'anime' });
    const [contentType, setContentType] = useState('anime'); // 'anime' or 'manga'

    const navigate = (newPage, id = null, type = contentType) => {
        setPage(prev => ({
            current: newPage,
            previous: prev.current === newPage ? prev.previous : prev.current,
            selectedId: id,
            selectedContentType: type
        }));
    };
    
    const goBack = () => {
       setPage(prev => ({
           current: prev.previous || 'home',
           previous: 'home',
           selectedId: null,
           selectedContentType: contentType
       }));
    };
    
    const handleContentTypeChange = (newType) => {
      setContentType(newType);
      if(!['home', 'search', 'rankings', 'trending', 'schedules', 'websites', 'about'].includes(page.current)) {
          navigate('rankings', null, newType);
      }
    };

    const renderPage = () => {
        switch (page.current) {
            case 'home': return <HomePage navigate={navigate} />;
            case 'rankings': return <RankingsPage navigate={navigate} contentType={contentType} />;
            case 'trending': return <TrendingPage navigate={navigate} contentType={contentType} />;
            case 'search': return <SearchPage navigate={navigate} contentType={contentType} />;
            case 'schedules': return <UpcomingPage navigate={navigate} contentType={contentType} />;
            case 'websites': return <WebsitesPage contentType={contentType} />;
            case 'about': return <AboutPage />;
            case 'details': return <DetailsPage animeId={page.selectedId} contentType={page.selectedContentType} onBack={goBack} />;
            default: return <HomePage navigate={navigate} />;
        }
    };

    const NavLink = ({ pageName, label, icon }) => (
        <button
            onClick={() => navigate(pageName)}
            className={`nav-link ${page.current === pageName ? 'active' : ''}`}
        >
            {icon}
            <span className="nav-link-label">{label}</span>
        </button>
    );
    
    const ContentTypeToggle = ({ type, label }) => (
        <button
            onClick={() => handleContentTypeChange(type)}
            className={`content-type-toggle ${contentType === type ? `active ${type}`: ''}`}
        >
            {label}
        </button>
    );

    const AppStyles = () => (
        <style>{`
            /* --- GLOBAL & THEME VARIABLES --- */
            :root {
                --font-family-sans: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif;
                --color-gray-100: #f7fafc;
                --color-gray-200: #edf2f7;
                --color-gray-300: #e2e8f0;
                --color-gray-400: #cbd5e0;
                --color-gray-500: #a0aec0;
                --color-gray-600: #718096;
                --color-gray-700: #4a5568;
                --color-gray-800: #2d3748;
                --color-yellow-400: #f6e05e;
                --color-red-500: #f56565;
                --shadow-md: 0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06);
                --shadow-lg: 0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05);
            }

            .app-container.anime {
                --accent-color: #4f46e5;
                --accent-color-hover: #4338ca;
                --accent-text-color: #4f46e5;
                --accent-list-item-hover: #eef2ff;
                --accent-spinner-color: #4f46e5;
            }

            .app-container.manga {
                --accent-color: #16a34a;
                --accent-color-hover: #15803d;
                --accent-text-color: #16a34a;
                --accent-list-item-hover: #f0fdf4;
                --accent-spinner-color: #16a34a;
            }


            /* --- ANIMATIONS --- */
            @keyframes fadeIn {
                from { opacity: 0; transform: translateY(10px); }
                to { opacity: 1; transform: translateY(0); }
            }

            /* --- BASE STYLES --- */
            body {
                margin: 0;
                font-family: var(--font-family-sans);
                background-color: var(--color-gray-100);
                color: var(--color-gray-800);
            }

            .app-container {
                min-height: 100vh;
            }

            .accent-text {
                color: var(--accent-text-color);
            }

            .error-message {
                color: var(--color-red-500);
                text-align: center;
                padding: 1rem;
            }

            /* --- LAYOUT --- */
            .app-layout {
                display: flex;
                flex-direction: column;
            }
            .sidebar {
                background-color: white;
                border-right: 1px solid var(--color-gray-200);
                padding: 1rem;
                display: flex;
                flex-direction: column;
            }
            .main-content {
                flex: 1;
            }

            /* --- ICONS --- */
            .icon-sm { width: 1.5rem; height: 1.5rem; }
            .icon-md { width: 1.5rem; height: 1.5rem; }
            .icon-lg { width: 3rem; height: 3rem; }

            /* --- SIDEBAR & NAVIGATION --- */
            .sidebar-header {
                display: flex;
                align-items: center;
                margin-bottom: 1.5rem;
            }
            .sidebar-logo {
                width: 2.5rem;
                height: 2.5rem;
                background-color: var(--accent-color);
                border-radius: 9999px;
                display: flex;
                align-items: center;
                justify-content: center;
                color: white;
                font-weight: bold;
                font-size: 1.125rem;
            }
            .sidebar-title {
                display: none;
                margin-left: 0.75rem;
                font-size: 1.25rem;
                font-weight: bold;
                color: var(--color-gray-800);
            }
            .content-type-group {
                margin-bottom: 1.5rem;
            }
            .content-type-wrapper {
                display: flex;
                background-color: var(--color-gray-200);
                border-radius: 0.5rem;
                padding: 0.25rem;
                gap: 0.25rem;
            }
            .content-type-toggle {
                width: 100%;
                text-align: center;
                padding: 0.5rem 1rem;
                border-radius: 0.375rem;
                font-size: 0.875rem;
                font-weight: 600;
                transition: all 0.2s;
                background: transparent;
                border: none;
                cursor: pointer;
                color: var(--color-gray-700);
            }
            .content-type-toggle:hover {
                background-color: var(--color-gray-300);
            }
            .content-type-toggle.active.anime {
                background-color: #4f46e5;
                color: white;
                box-shadow: var(--shadow-md);
            }
            .content-type-toggle.active.manga {
                background-color: #16a34a;
                color: white;
                box-shadow: var(--shadow-md);
            }

            .nav-links { display: flex; flex-direction: column; gap: 0.5rem; }
            .nav-link {
                display: flex;
                align-items: center;
                justify-content: center;
                width: 100%;
                padding: 0.75rem 1rem;
                border-radius: 0.5rem;
                font-size: 0.875rem;
                font-weight: 500;
                transition: all 0.2s;
                color: var(--color-gray-600);
                background-color: transparent;
                border: none;
                cursor: pointer;
            }
            .nav-link:hover {
                background-color: var(--color-gray-200);
                color: var(--color-gray-800);
            }
            .nav-link.active {
                background-color: var(--accent-color);
                color: white;
                box-shadow: var(--shadow-md);
            }
            .nav-link-label { display: none; margin-left: 0.75rem; }

            /* --- PAGE WRAPPER --- */
            .page-wrapper {
                padding: 1rem;
                animation: fadeIn 0.5s ease-out forwards;
            }
            .page-header {
                display: flex;
                align-items: center;
                margin-bottom: 1.5rem;
            }
            .page-title {
                font-size: 1.875rem;
                font-weight: bold;
                color: var(--color-gray-800);
            }
            .back-button {
                margin-right: 1rem;
                padding: 0.5rem;
                border-radius: 9999px;
                background-color: transparent;
                border: none;
                cursor: pointer;
                transition: background-color 0.2s;
            }
            .back-button:hover { background-color: var(--color-gray-200); }
            .back-button .icon-sm { color: var(--color-gray-700); }


            /* --- CARD, LIST & GRID CONTAINERS --- */
            .card-container {
                background-color: white;
                border-radius: 0.75rem;
                box-shadow: var(--shadow-md);
                overflow: hidden;
                border: 1px solid var(--color-gray-200);
            }
            .list-container {
                list-style: none;
                padding: 0;
                margin: 0;
            }
            .list-container > *:not(:first-child) {
                border-top: 1px solid var(--color-gray-200);
            }
            .list-container-divided > *:not(:first-child) {
                border-top: 1px solid var(--color-gray-200);
            }
            .grid-container {
                display: grid;
                grid-template-columns: repeat(2, 1fr);
                gap: 1rem;
            }


            /* --- HOME PAGE --- */
            .home-page {
                display: flex;
                flex-direction: column;
                align-items: center;
                justify-content: center;
                padding: 1rem;
                text-align: center;
                height: 100%;
            }
            .home-hero { max-width: 64rem; margin: 0 auto; }
            .home-title { font-size: 2.25rem; font-weight: 800; color: var(--color-gray-800); line-height: 1.2; }
            .home-subtitle { margin-top: 1rem; font-size: 1.125rem; color: var(--color-gray-600); max-width: 42rem; margin-left: auto; margin-right: auto; }
            .home-cta { margin-top: 2rem; display: flex; justify-content: center; gap: 1rem; }
            .button-primary {
                background-color: var(--accent-color);
                color: white;
                font-weight: bold;
                padding: 0.75rem 1.5rem;
                border-radius: 0.5rem;
                box-shadow: var(--shadow-lg);
                transition: all 0.3s;
                transform-origin: center;
                border: none;
                cursor: pointer;
            }
            .button-primary:hover {
                background-color: var(--accent-color-hover);
                transform: scale(1.05);
            }
            .home-features {
                margin-top: 4rem;
                display: grid;
                grid-template-columns: 1fr;
                gap: 2rem;
                width: 100%;
                max-width: 80rem;
            }
            .feature-card {
                background-color: white;
                padding: 1.5rem;
                border-radius: 0.75rem;
                box-shadow: var(--shadow-md);
                border: 1px solid var(--color-gray-200);
            }
            .feature-icon {
                width: 3rem;
                height: 3rem;
                color: var(--accent-text-color);
                margin: 0 auto 1rem auto;
            }
            .feature-title { font-size: 1.25rem; font-weight: 600; color: var(--color-gray-800); margin-bottom: 0.5rem; }
            .feature-description { color: var(--color-gray-600); }

            /* --- RANKINGS PAGE --- */
            .filter-group {
                margin-bottom: 1.5rem;
                display: flex;
                gap: 1rem;
                flex-wrap: wrap;
            }
            .filter-button {
                padding: 0.5rem 1rem;
                font-size: 0.875rem;
                font-weight: 600;
                border-radius: 0.375rem;
                transition: all 0.2s;
                border: 1px solid var(--color-gray-300);
                cursor: pointer;
                background-color: white;
                color: var(--color-gray-700);
            }
            .filter-button:hover { background-color: var(--color-gray-100); }
            .filter-button.active {
                background-color: var(--accent-color);
                color: white;
                box-shadow: var(--shadow-md);
                border-color: transparent;
            }
            .ranking-item {
                display: flex;
                align-items: center;
                padding: 1rem;
                transition: background-color 0.2s;
                cursor: pointer;
            }
            .ranking-item:nth-child(even) { background-color: var(--color-gray-100); }
            .ranking-item:hover { background-color: var(--accent-list-item-hover); }
            .ranking-item-main { display: flex; align-items: center; gap: 1rem; flex-grow: 1; }
            .ranking-number { font-size: 1.5rem; font-weight: bold; width: 2rem; text-align: center; }
            .ranking-image { width: 3rem; height: 4rem; object-fit: cover; border-radius: 0.375rem; box-shadow: 0 1px 3px rgba(0,0,0,0.1); }
            .ranking-title { font-size: 1.125rem; font-weight: 600; color: var(--color-gray-800); }
            .ranking-meta { font-size: 0.875rem; color: var(--color-gray-500); }
            .ranking-item-stats { margin-left: auto; text-align: right; flex-shrink: 0; }
            .score { font-size: 1.25rem; font-weight: bold; color: var(--color-gray-700); display: flex; align-items: center; }
            .score-icon { width: 1.25rem; height: 1.25rem; color: var(--color-yellow-400); margin-right: 0.25rem; }
            .members { font-size: 0.875rem; color: var(--color-gray-500); }

            /* --- TRENDING PAGE --- */
            .grid-card { cursor: pointer; }
            .grid-card-image-wrapper {
                position: relative;
                overflow: hidden;
                border-radius: 0.5rem;
                box-shadow: var(--shadow-lg);
                transition: transform 0.3s;
            }
            .grid-card:hover .grid-card-image-wrapper { transform: translateY(-0.5rem); }
            .grid-card-image { width: 100%; height: 16rem; object-fit: cover; }
            .grid-card-overlay {
                position: absolute;
                inset: 0;
                background: linear-gradient(to top, rgba(0,0,0,0.8), rgba(0,0,0,0.4), transparent);
            }
            .grid-card-content { position: absolute; bottom: 0; left: 0; padding: 0.75rem; color: white; }
            .grid-card-title { font-weight: bold; font-size: 1rem; line-height: 1.2; }
            .grid-card-score { display: flex; align-items: center; font-size: 0.875rem; margin-top: 0.25rem; }

            /* --- SEARCH PAGE --- */
            .search-input-wrapper { position: relative; margin-bottom: 1rem; }
            .search-input {
                width: 100%;
                padding: 0.75rem 1rem 0.75rem 3rem;
                border: 1px solid var(--color-gray-300);
                border-radius: 0.5rem;
                box-shadow: 0 1px 2px 0 rgba(0,0,0,0.05);
                outline: none;
                transition: box-shadow 0.2s;
                box-sizing: border-box;
            }
            .search-input:focus { box-shadow: 0 0 0 2px var(--accent-color); }
            .search-input-icon {
                position: absolute;
                left: 1rem;
                top: 50%;
                transform: translateY(-50%);
                width: 1.5rem;
                height: 1.5rem;
                color: var(--color-gray-400);
            }
            .search-filters {
                display: grid;
                grid-template-columns: 1fr;
                gap: 1rem;
                margin-bottom: 1.5rem;
            }
            .filter-select {
                width: 100%;
                padding: 0.5rem;
                border: 1px solid var(--color-gray-300);
                border-radius: 0.5rem;
                box-shadow: 0 1px 2px 0 rgba(0,0,0,0.05);
                outline: none;
                background-color: white;
            }
            .filter-select:focus { box-shadow: 0 0 0 2px var(--accent-color); }
            .search-results-container {
                background-color: white;
                border-radius: 0.75rem;
                box-shadow: var(--shadow-md);
                border: 1px solid var(--color-gray-200);
                padding: 1rem;
                min-height: 18.75rem;
            }
            .search-results-list { list-style: none; padding: 0; margin: 0; display: flex; flex-direction: column; gap: 1rem; }
            .search-result-item {
                padding: 1rem;
                background-color: var(--color-gray-100);
                border-radius: 0.5rem;
                transition: background-color 0.2s;
                display: flex;
                align-items: flex-start;
                gap: 1rem;
                cursor: pointer;
            }
            .search-result-item:hover { background-color: var(--accent-list-item-hover); }
            .search-result-image { width: 4rem; height: 6rem; object-fit: cover; border-radius: 0.375rem; box-shadow: 0 1px 2px rgba(0,0,0,0.1); flex-shrink: 0; }
            .search-result-title { font-size: 1.125rem; font-weight: 600; }
            .search-result-meta { font-size: 0.875rem; font-weight: 500; color: var(--color-gray-500); margin-bottom: 0.25rem; }
            .search-result-synopsis { color: var(--color-gray-600); font-size: 0.875rem; }
            .placeholder-message { text-align: center; padding: 2rem; color: var(--color-gray-500); }

            /* --- UPCOMING PAGE --- */
            .upcoming-item {
                display: flex;
                flex-direction: column;
                padding: 1rem;
                transition: background-color 0.2s;
                cursor: pointer;
            }
            .upcoming-item:hover { background-color: var(--accent-list-item-hover); }
            .upcoming-date { margin-bottom: 0.5rem; font-weight: bold; }
            .upcoming-title { font-size: 1.125rem; font-weight: 600; color: var(--color-gray-800); }
            .upcoming-meta { color: var(--color-gray-600); }

            /* --- WEBSITES PAGE --- */
            .websites-grid {
                display: grid;
                grid-template-columns: 1fr;
                gap: 1.5rem;
            }
            .website-card {
                background-color: white;
                padding: 1.5rem;
                border-radius: 0.75rem;
                box-shadow: var(--shadow-md);
                border: 1px solid var(--color-gray-200);
                text-decoration: none;
                color: inherit;
                transition: transform 0.2s ease-in-out, box-shadow 0.2s ease-in-out, border-color 0.2s ease-in-out;
                display: flex;
                flex-direction: column;
            }
            .website-card:hover {
                transform: translateY(-5px);
                box-shadow: var(--shadow-lg);
                border-color: var(--accent-color);
            }
            .website-title {
                font-size: 1.25rem;
                font-weight: 600;
                color: var(--accent-text-color);
                margin-top: 0;
                margin-bottom: 0.5rem;
            }
            .website-description {
                color: var(--color-gray-600);
                flex-grow: 1;
                margin-bottom: 1rem;
            }
            .website-url {
                color: var(--color-gray-500);
                font-size: 0.875rem;
                word-break: break-all;
            }

            /* --- ABOUT PAGE --- */
            .about-content {
                background-color: white;
                padding: 1.5rem;
                border-radius: 0.75rem;
                box-shadow: var(--shadow-md);
                border: 1px solid var(--color-gray-200);
            }
            .about-description {
                color: var(--color-gray-700);
                line-height: 1.6;
                font-size: 1.125rem;
                max-width: 65ch;
                margin: 0 auto 2rem auto;
                text-align: center;
            }
            .team-title {
                font-size: 1.75rem;
                font-weight: bold;
                text-align: center;
                margin-bottom: 2rem;
                color: var(--color-gray-800);
            }
            .team-grid {
                display: grid;
                grid-template-columns: 1fr 1fr;
                gap: 2rem;
                max-width: 50rem;
                margin: 0 auto;
            }
            .team-member-card {
                text-align: center;
            }
            .team-member-avatar {
                width: 8rem;
                height: 8rem;
                border-radius: 9999px;
                margin: 0 auto 1rem auto;
                box-shadow: var(--shadow-lg);
                border: 3px solid white;
            }
            .team-member-name {
                font-size: 1.125rem;
                font-weight: 600;
                color: var(--color-gray-800);
            }
            
            /* --- DETAILS PAGE --- */
            .details-layout { display: flex; flex-direction: column; gap: 2rem; }
            .details-sidebar { flex-shrink: 0; }
            .details-image { width: 100%; border-radius: 0.75rem; box-shadow: var(--shadow-lg); margin-bottom: 1rem; }
            .details-info-box { background-color: white; padding: 1rem; border-radius: 0.75rem; box-shadow: var(--shadow-md); border: 1px solid var(--color-gray-200); }
            .details-info-box h3 { margin-top: 0; }
            .details-main { display: flex; flex-direction: column; gap: 1.5rem; }
            .details-card { background-color: white; padding: 1.5rem; border-radius: 0.75rem; box-shadow: var(--shadow-md); border: 1px solid var(--color-gray-200); }
            .details-section-title { font-size: 1.5rem; font-weight: bold; margin-bottom: 1rem; margin-top: 0; }
            .synopsis-text { color: var(--color-gray-700); line-height: 1.6; }
            .character-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 1rem; }
            .character-card { text-align: center; }
            .character-image { width: 6rem; height: 6rem; margin: 0 auto 0.5rem auto; border-radius: 9999px; object-fit: cover; box-shadow: var(--shadow-md); }
            .character-name { font-weight: 600; font-size: 0.875rem; }
            .character-role { font-size: 0.75rem; color: var(--color-gray-500); }
            .review-list { display: flex; flex-direction: column; gap: 1rem; }
            .review-item { border-bottom: 1px solid var(--color-gray-200); padding-bottom: 1rem; }
            .review-list > div:last-child { border-bottom: none; }
            .review-header { display: flex; align-items: center; margin-bottom: 0.5rem; }
            .review-user-image { width: 2.5rem; height: 2.5rem; border-radius: 9999px; margin-right: 0.75rem; }
            .review-username { font-weight: bold; }
            .review-score { font-size: 0.875rem; color: #d69e2e; font-weight: 600; }
            .review-text { color: var(--color-gray-600); font-size: 0.875rem; }

            /* --- GEMINI FEATURES --- */
            .gemini-card {
                background: linear-gradient(135deg, var(--accent-list-item-hover), #ffffff);
                padding: 1.5rem;
                border-radius: 0.75rem;
                box-shadow: var(--shadow-md);
                border: 1px solid var(--accent-color);
            }
            .gemini-header {
                display: flex;
                align-items: center;
                gap: 0.75rem;
                margin-bottom: 1rem;
            }
            .gemini-icon {
                width: 1.75rem;
                height: 1.75rem;
                color: var(--accent-text-color);
            }
            .gemini-card .details-section-title {
                margin-bottom: 0;
                font-size: 1.25rem;
            }
            .gemini-actions {
                display: flex;
                gap: 0.75rem;
                margin-bottom: 1rem;
                flex-wrap: wrap;
            }
            .gemini-button {
                background-color: white;
                color: var(--accent-text-color);
                font-weight: 600;
                padding: 0.5rem 1rem;
                border-radius: 0.5rem;
                border: 1px solid var(--accent-color);
                box-shadow: var(--shadow-md);
                transition: all 0.2s;
                cursor: pointer;
            }
            .gemini-button:hover {
                background-color: var(--accent-color);
                color: white;
            }
            .gemini-button:disabled {
                background-color: var(--color-gray-200);
                color: var(--color-gray-500);
                border-color: var(--color-gray-300);
                cursor: not-allowed;
            }
            .gemini-response {
                background-color: rgba(255, 255, 255, 0.7);
                padding: 1rem;
                border-radius: 0.5rem;
                border: 1px solid var(--color-gray-200);
            }
            .gemini-response-text {
                white-space: pre-wrap;
                word-wrap: break-word;
                font-family: var(--font-family-sans);
                font-size: 0.9rem;
                color: var(--color-gray-800);
                line-height: 1.6;
            }

            /* --- HELPERS --- */
            .load-more-container {
                margin-top: 1.5rem;
                text-align: center;
            }
            .load-more-button {
                background-color: var(--accent-color);
                color: white;
                font-weight: bold;
                padding: 0.75rem 1.5rem;
                border-radius: 0.5rem;
                box-shadow: var(--shadow-md);
                transition: background-color 0.2s;
                border: none;
                cursor: pointer;
            }
            .load-more-button:hover {
                background-color: var(--accent-color-hover);
            }
            .load-more-button:disabled {
                background-color: var(--color-gray-400);
                cursor: not-allowed;
            }
            .loading-spinner-container {
                display: flex;
                justify-content: center;
                align-items: center;
                padding: 2rem;
            }
            .loading-spinner {
                width: 4rem;
                height: 4rem;
                border: 4px dashed var(--accent-spinner-color);
                border-radius: 50%;
                animation: spin 1s linear infinite;
            }
            @keyframes spin {
                from { transform: rotate(0deg); }
                to { transform: rotate(360deg); }
            }

            /* --- RESPONSIVENESS --- */
            @media (min-width: 768px) {
                .app-layout { flex-direction: row; }
                .sidebar { width: 16rem; min-height: 100vh; }
                .sidebar-title { display: block; }
                .nav-link { justify-content: flex-start; }
                .nav-link-label { display: inline; }
                .page-wrapper { padding: 2rem; }
                .page-title { font-size: 2.25rem; }
                .home-title { font-size: 3.75rem; }
                .home-subtitle { font-size: 1.25rem; }
                .home-features { grid-template-columns: repeat(3, 1fr); }
                .grid-container { grid-template-columns: repeat(4, 1fr); }
                .search-filters { grid-template-columns: repeat(2, 1fr); }
                .upcoming-item { flex-direction: row; align-items: center; }
                .upcoming-date { width: 33.33%; margin-bottom: 0; }
                .upcoming-details { width: 66.67%; }
                .websites-grid { grid-template-columns: repeat(2, 1fr); }
                .team-grid { grid-template-columns: repeat(4, 1fr); }
                .details-layout { flex-direction: row; }
                .details-sidebar { width: 33.33%; }
                .details-main { width: 66.67%; }
                .character-grid { grid-template-columns: repeat(4, 1fr); }
            }

            @media (min-width: 1024px) {
                .grid-container { grid-template-columns: repeat(6, 1fr); }
                .search-filters { grid-template-columns: repeat(4, 1fr); }
                .websites-grid { grid-template-columns: repeat(3, 1fr); }
            }
        `}
        </style>
    );

    return (
        <div className={`app-container ${contentType}`}>
            <AppStyles />
            <div className="app-layout">
                <nav className="sidebar">
                    <div className="sidebar-header">
                       <div className="sidebar-logo">
                           OH
                       </div>
                       <h2 className="sidebar-title">OtakuHub</h2>
                    </div>

                    <div className="content-type-group">
                        <div className="content-type-wrapper">
                           <ContentTypeToggle type="anime" label="Anime" />
                           <ContentTypeToggle type="manga" label="Manga" />
                        </div>
                    </div>

                    <div className="nav-links">
                        <NavLink pageName="home" label="Home" icon={<HomeIcon className="icon-md"/>} />
                        <NavLink pageName="rankings" label="Rankings" icon={<ChartBarIcon className="icon-md"/>} />
                        <NavLink pageName="trending" label="Trending" icon={<TrendingUpIcon className="icon-md"/>} />
                        <NavLink pageName="search" label="Search" icon={<SearchIcon className="icon-md"/>} />
                        <NavLink pageName="schedules" label="Upcoming" icon={<CalendarIcon className="icon-md"/>} />
                        <NavLink pageName="websites" label="Websites" icon={<GlobeAltIcon className="icon-md"/>} />
                        <NavLink pageName="about" label="About" icon={<InformationCircleIcon className="icon-md"/>} />
                    </div>
                </nav>
                <main className="main-content">
                    {renderPage()}
                </main>
            </div>
        </div>
    );
}

