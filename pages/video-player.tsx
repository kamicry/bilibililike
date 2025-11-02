import React, { useState, useEffect } from 'react';

interface Video {
  id: string;
  title: string;
  duration: string;
  thumbnail?: string;
}

interface PaginationState {
  currentPage: number;
  totalPages: number;
  totalItems: number;
  itemsPerPage: number;
}

const VideoPlayer: React.FC = () => {
  const [videos, setVideos] = useState<Video[]>([]);
  const [currentVideo, setCurrentVideo] = useState<Video | null>(null);
  const [loading, setLoading] = useState(false);
  const [pagination, setPagination] = useState<PaginationState>({
    currentPage: 1,
    totalPages: 1,
    totalItems: 0,
    itemsPerPage: 20,
  });

  useEffect(() => {
    fetchVideos(1);
  }, []);

  const fetchVideos = async (page: number) => {
    setLoading(true);
    try {
      const response = await fetch(`/api/videos?page=${page}&limit=${pagination.itemsPerPage}`);
      const data = await response.json();
      
      setVideos(data.videos || []);
      setPagination({
        currentPage: data.pagination?.currentPage || page,
        totalPages: data.pagination?.totalPages || 1,
        totalItems: data.pagination?.totalItems || 0,
        itemsPerPage: data.pagination?.itemsPerPage || 20,
      });
      
      if (data.videos && data.videos.length > 0 && !currentVideo) {
        setCurrentVideo(data.videos[0]);
      }
    } catch (error) {
      console.error('Error fetching videos:', error);
      setPagination(prev => ({
        ...prev,
        currentPage: page,
      }));
    } finally {
      setLoading(false);
    }
  };

  const handlePreviousPage = () => {
    if (pagination.currentPage > 1) {
      const newPage = pagination.currentPage - 1;
      fetchVideos(newPage);
    }
  };

  const handleNextPage = () => {
    if (pagination.currentPage < pagination.totalPages) {
      const newPage = pagination.currentPage + 1;
      fetchVideos(newPage);
    }
  };

  const handleVideoSelect = (video: Video) => {
    setCurrentVideo(video);
  };

  const isPreviousDisabled = pagination.currentPage <= 1;
  const isNextDisabled = pagination.currentPage >= pagination.totalPages || pagination.totalPages === 0;

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        height: '100vh',
        overflow: 'auto',
        backgroundColor: '#f5f5f5',
      }}
    >
      <header
        style={{
          padding: '20px',
          backgroundColor: '#ffffff',
          borderBottom: '1px solid #e0e0e0',
          boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
        }}
      >
        <h1 style={{ margin: 0, fontSize: '24px', color: '#333' }}>Video Player</h1>
      </header>

      <div
        style={{
          display: 'flex',
          flex: 1,
          padding: '20px',
          gap: '20px',
          overflow: 'auto',
        }}
      >
        <aside
          style={{
            width: '300px',
            backgroundColor: '#ffffff',
            borderRadius: '8px',
            padding: '16px',
            boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
            display: 'flex',
            flexDirection: 'column',
            maxHeight: 'calc(100vh - 120px)',
          }}
        >
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginBottom: '16px',
              paddingBottom: '12px',
              borderBottom: '2px solid #e0e0e0',
            }}
          >
            <h2 style={{ margin: 0, fontSize: '18px', color: '#333' }}>Playlist</h2>
            <span style={{ fontSize: '14px', color: '#666' }}>
              {pagination.totalItems} videos
            </span>
          </div>

          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginBottom: '12px',
              gap: '8px',
            }}
          >
            <button
              onClick={handlePreviousPage}
              disabled={isPreviousDisabled}
              style={{
                flex: 1,
                padding: '8px 16px',
                fontSize: '14px',
                backgroundColor: isPreviousDisabled ? '#e0e0e0' : '#2196F3',
                color: isPreviousDisabled ? '#999' : '#ffffff',
                border: 'none',
                borderRadius: '4px',
                cursor: isPreviousDisabled ? 'not-allowed' : 'pointer',
                transition: 'all 0.3s ease',
                fontWeight: '500',
              }}
              onMouseOver={(e) => {
                if (!isPreviousDisabled) {
                  e.currentTarget.style.backgroundColor = '#1976D2';
                }
              }}
              onMouseOut={(e) => {
                if (!isPreviousDisabled) {
                  e.currentTarget.style.backgroundColor = '#2196F3';
                }
              }}
            >
              ← Previous
            </button>
            <span style={{ fontSize: '14px', color: '#666', whiteSpace: 'nowrap' }}>
              {pagination.currentPage} / {pagination.totalPages}
            </span>
            <button
              onClick={handleNextPage}
              disabled={isNextDisabled}
              style={{
                flex: 1,
                padding: '8px 16px',
                fontSize: '14px',
                backgroundColor: isNextDisabled ? '#e0e0e0' : '#2196F3',
                color: isNextDisabled ? '#999' : '#ffffff',
                border: 'none',
                borderRadius: '4px',
                cursor: isNextDisabled ? 'not-allowed' : 'pointer',
                transition: 'all 0.3s ease',
                fontWeight: '500',
              }}
              onMouseOver={(e) => {
                if (!isNextDisabled) {
                  e.currentTarget.style.backgroundColor = '#1976D2';
                }
              }}
              onMouseOut={(e) => {
                if (!isNextDisabled) {
                  e.currentTarget.style.backgroundColor = '#2196F3';
                }
              }}
            >
              Next →
            </button>
          </div>

          <div
            style={{
              flex: 1,
              overflowY: 'auto',
              overflowX: 'hidden',
              maxHeight: '600px',
            }}
            className="playlist-scroll"
          >
            {loading ? (
              <div style={{ textAlign: 'center', padding: '20px', color: '#666' }}>
                Loading...
              </div>
            ) : videos.length === 0 ? (
              <div style={{ textAlign: 'center', padding: '20px', color: '#666' }}>
                No videos available
              </div>
            ) : (
              videos.map((video) => (
                <div
                  key={video.id}
                  onClick={() => handleVideoSelect(video)}
                  style={{
                    padding: '12px',
                    marginBottom: '8px',
                    backgroundColor: currentVideo?.id === video.id ? '#e3f2fd' : '#f9f9f9',
                    border: currentVideo?.id === video.id ? '2px solid #2196F3' : '1px solid #e0e0e0',
                    borderRadius: '6px',
                    cursor: 'pointer',
                    transition: 'all 0.2s ease',
                  }}
                  onMouseOver={(e) => {
                    if (currentVideo?.id !== video.id) {
                      e.currentTarget.style.backgroundColor = '#f0f0f0';
                      e.currentTarget.style.transform = 'translateX(4px)';
                    }
                  }}
                  onMouseOut={(e) => {
                    if (currentVideo?.id !== video.id) {
                      e.currentTarget.style.backgroundColor = '#f9f9f9';
                      e.currentTarget.style.transform = 'translateX(0)';
                    }
                  }}
                >
                  <div style={{ fontWeight: '500', fontSize: '14px', color: '#333', marginBottom: '4px' }}>
                    {video.title}
                  </div>
                  <div style={{ fontSize: '12px', color: '#666' }}>
                    {video.duration}
                  </div>
                </div>
              ))
            )}
          </div>
        </aside>

        <main
          style={{
            flex: 1,
            display: 'flex',
            flexDirection: 'column',
            gap: '20px',
            overflow: 'auto',
          }}
        >
          <div
            style={{
              backgroundColor: '#ffffff',
              borderRadius: '8px',
              padding: '16px',
              boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
            }}
          >
            <div
              style={{
                width: '100%',
                aspectRatio: '16/9',
                backgroundColor: '#000',
                borderRadius: '4px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#fff',
                fontSize: '18px',
              }}
            >
              {currentVideo ? (
                <div style={{ textAlign: 'center' }}>
                  <div style={{ fontSize: '24px', marginBottom: '8px' }}>▶</div>
                  <div>Playing: {currentVideo.title}</div>
                </div>
              ) : (
                <div>Select a video to play</div>
              )}
            </div>
          </div>

          <div
            style={{
              backgroundColor: '#ffffff',
              borderRadius: '8px',
              padding: '20px',
              boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
              maxHeight: '400px',
              overflow: 'auto',
            }}
            className="video-info-scroll"
          >
            <h2 style={{ margin: '0 0 16px 0', fontSize: '20px', color: '#333' }}>
              {currentVideo?.title || 'No video selected'}
            </h2>
            <div style={{ color: '#666', lineHeight: '1.6' }}>
              <p>Duration: {currentVideo?.duration || 'N/A'}</p>
              <p>Video ID: {currentVideo?.id || 'N/A'}</p>
              <div style={{ marginTop: '16px', paddingTop: '16px', borderTop: '1px solid #e0e0e0' }}>
                <h3 style={{ margin: '0 0 8px 0', fontSize: '16px', color: '#333' }}>Description</h3>
                <p style={{ margin: 0 }}>
                  This is a placeholder for video description. In a real application, this would contain
                  detailed information about the video, including tags, upload date, view count, and more.
                  The content area has scrolling enabled when the content exceeds the maximum height.
                </p>
              </div>
            </div>
          </div>
        </main>
      </div>

      <style jsx>{`
        .playlist-scroll::-webkit-scrollbar,
        .video-info-scroll::-webkit-scrollbar,
        div[style*="overflow: auto"]::-webkit-scrollbar {
          width: 8px;
          height: 8px;
        }

        .playlist-scroll::-webkit-scrollbar-track,
        .video-info-scroll::-webkit-scrollbar-track,
        div[style*="overflow: auto"]::-webkit-scrollbar-track {
          background: #f1f1f1;
          border-radius: 4px;
        }

        .playlist-scroll::-webkit-scrollbar-thumb,
        .video-info-scroll::-webkit-scrollbar-thumb,
        div[style*="overflow: auto"]::-webkit-scrollbar-thumb {
          background: #888;
          border-radius: 4px;
        }

        .playlist-scroll::-webkit-scrollbar-thumb:hover,
        .video-info-scroll::-webkit-scrollbar-thumb:hover,
        div[style*="overflow: auto"]::-webkit-scrollbar-thumb:hover {
          background: #555;
        }

        * {
          scrollbar-width: thin;
          scrollbar-color: #888 #f1f1f1;
        }
      `}</style>
    </div>
  );
};

export default VideoPlayer;
