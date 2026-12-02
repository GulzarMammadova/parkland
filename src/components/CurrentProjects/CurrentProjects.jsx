
import React, { useState } from "react";
import "./CurrentProjects.scss";
import { useLang } from "../../context/LanguageContext";

const CurrentProjects = () => {
  const { lang } = useLang();

const sectionTitle = {
  AZ: "Davam Edən Layihələr",
  EN: "Ongoing Projects",
};
  const [isPlaying, setIsPlaying] = useState(false);

  const project = {
    videoUrl:
      "https://sxfzzmndbqzvnutdoitl.supabase.co/storage/v1/object/public/projects/current-projects/project-01.mp4",

    poster:
      "https://sxfzzmndbqzvnutdoitl.supabase.co/storage/v1/object/public/projects/current-projects/project-01-poster.png",
  };

  const handlePlay = () => {
    setIsPlaying(true);
  };

  return (
    <section className="currentProjects" id="current-projects">
      <div className="currentProjects__container">

        {/* Section heading */}
        <div className="currentProjects__header">
<h2 className="currentProjects__title">
  {sectionTitle[lang] || sectionTitle.AZ}
</h2>
        </div>

        {/* Video */}
        <div className="currentProjects__mediaWrapper">
          <div className="currentProjects__videoContainer">

            {!isPlaying ? (
              <>
                <img
                  className="currentProjects__preview"
                  src={project.poster}
                  alt="ParkLand project"
                />

                <button
                  type="button"
                  className="currentProjects__playButton"
                  onClick={handlePlay}
                  aria-label="Play project video"
                >
                  <span className="currentProjects__playIcon">
                    ▶
                  </span>
                </button>
              </>
            ) : (
              <video
                key={project.videoUrl}
                className="currentProjects__preview"
                src={project.videoUrl}
                controls
                autoPlay
                playsInline
                preload="metadata"
              />
            )}

          </div>
        </div>

      </div>
    </section>
  );
};

export default CurrentProjects;
