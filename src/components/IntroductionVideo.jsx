import { FiPlayCircle, FiFileText, FiAward } from 'react-icons/fi';

export default function IntroductionVideo() {
  return (
    <div className="introduction-showcase">
      <div className="video-heading">
        <span className="video-label"><FiPlayCircle aria-hidden="true" /> Meet the developer</span>
        <span className="video-format">Self-introduction</span>
      </div>
      <div className="video-frame">
        <iframe
          src="https://www.youtube-nocookie.com/embed/bIQLXKXTFMo?playsinline=1&rel=0&controls=1"
          title="Swan Yi Win Thu Ya — self-introduction video"
          loading="eager"
          referrerPolicy="strict-origin-when-cross-origin"
          allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share; fullscreen"
          allowFullScreen
        />
      </div>
      <div className="video-caption">
        <h2>A personal introduction.</h2>
        <p>Get to know the person behind the projects. Play my introduction right here.</p>
      </div>
      <div className="recruiter-links">
        <a href="#certificates"><FiAward aria-hidden="true" /> Certificates & academic records</a>
        <a href="/Swan-Yi-Win-Thu-Ya-Resume.pdf" download><FiFileText aria-hidden="true" /> Download resume</a>
      </div>
    </div>
  );
}
