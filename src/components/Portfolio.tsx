
import { motion, useInView, AnimatePresence } from "framer-motion";
import { useRef, useState, useEffect } from "react";

export const Portfolio = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [activeProject, setActiveProject] = useState<number | null>(null);
  const [activeThumbnail, setActiveThumbnail] = useState<string | null>(null);

  useEffect(() => {
    document.body.style.overflow =
      activeProject !== null || activeThumbnail !== null ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [activeProject, activeThumbnail]);

  const projects = [
    {
      title: "Instagram Reels",
      category: "Vertical videos",
      color: "from-purple-500 to-pink-500",
      type: "vertical",
      videos: [
        "https://dl.dropboxusercontent.com/scl/fi/iedtxjgv1683mysi7iaxf/nested8.mp4?rlkey=7gdnuqwe8fiztnxu4k2tpbdg6&st=fmqjc3yc",
        "https://www.youtube.com/embed/dS1-617dK04",
        "https://dl.dropboxusercontent.com/scl/fi/m7mtrh7583sach2389npd/premium-edit.mp4?rlkey=0zhdxu4qlgrg5yf5uvdix0ob5&st=6dj99hla",
        "https://dl.dropboxusercontent.com/scl/fi/nqa4b29a86h425rok5qjh/creativity.mp4?rlkey=nijua2dfhbwehxdxx7di7rczo&st=b701py0n"
      ],
    },
    {
      title: "YouTube Long Form",
      category: "Long storytelling edits",
      color: "from-red-500 to-red-500",
      type: "horizontal",
      videos: [
       "https://dl.dropboxusercontent.com/scl/fi/99h8ad9vtpbnksi8jjeod/Iman-gadzi-style.mp4?rlkey=zf6xrg2km4bsd5dojvo92d1dv&st=c2ug064q",
        "https://dl.dropboxusercontent.com/scl/fi/mxgw4933cevamjnv52uyq/ATalkinghead1.mp4?rlkey=08cxx5j41eunp7ibxoixa6m7s&st=80dust0i",
        "https://dl.dropboxusercontent.com/scl/fi/mxd3t949pj7ye7czgphpc/Animated-talking-head.mp4?rlkey=8jxe7ly3ognwu6wcl3ccjr82p&st=ax0p24ps",
        "https://www.youtube.com/embed/hM2ZtCBXpm4?si=lUJDpls90TzYqvOF",
        "https://www.youtube.com/embed/w4sOLFkPxRY?si=AHxolAOUc5tY0oNv"
      ],
    },
    {
      title: "Thumbnails Showcase",
      category: "Creative visuals",
      color: "from-green-500 to-teal-500",
      type: "thumbnail",
      images: [
        "https://www.dropbox.com/scl/fi/85uwbi3iu7qv1937bpq2t/ps5-controlled-thumb.jpeg?rlkey=kv9dcdbk895jdxxne5onhrjy4&raw=1",
        "https://www.dropbox.com/scl/fi/czrvarxiujjuanhrqw0vr/sample-2.jpg?rlkey=1wfmhghevcloi48j4sobdr3nm&raw=1",
        "https://www.dropbox.com/scl/fi/0m0waaoa9do08w6lz7bwf/sample-14.jpg?rlkey=hv13p91pkr309g9z400jpgcab&raw=1",
        "https://www.dropbox.com/scl/fi/sxy1xyf3hfhn7xbquswk6/samplee.jpeg?rlkey=5xbk9ljcfa22quedze4q1jclp&raw=1",
        "https://www.dropbox.com/scl/fi/3qna1s8p9kf19fdtlki71/WhatsApp-Image-2025-05-02-at-10.54.28-PM.jpeg?rlkey=pwfrdd03kig1rg3dpgk32nl7v&raw=1",
        "https://www.dropbox.com/scl/fi/y49arpwx3gxmslhybmny3/Get-More-Clicks-with-Creative-YouTube-Thumbnails.jpeg?rlkey=h8gf8y4i77hlhf235kzqvaxgi&raw=1",
        "https://www.dropbox.com/scl/fi/1fawnix0rgjo8wuqh69jt/WhatsApp-Image-2025-05-02-at-10.51.35-PM.jpeg?rlkey=ourp15ocgsznh3ehkevtrmew4&raw=1",
        "https://www.dropbox.com/scl/fi/nk8zzanznpw2jqtn30hqk/sales.jpeg?rlkey=zp99dlotduyrt5ro76ptfilxa&raw=1",
        "https://www.dropbox.com/scl/fi/lea4w5h21spx3kllqh8jb/sample1.jpeg?rlkey=g9dhp2tsjhzvfi5jda2hg9b8t&raw=1"
      ]
    }
  ];

  const getAspectRatio = (type: string) => {
    switch(type) {
      case "vertical": return "177.78%";
      case "horizontal": return "56.25%";
      case "thumbnail": return "56.25%";
      default: return "56.25%";
    }
  };

  const getMaxWidth = (type: string) => {
    switch(type) {
      case "vertical": return "max-w-sm";
      case "horizontal": return "max-w-7xl";
      case "thumbnail": return "max-w-7xl";
      default: return "max-w-4xl";
    }
  };

  const getMinHeight = (type: string) => {
    switch(type) {
      case "vertical": return "800px";
      case "horizontal": return "480px";
      case "thumbnail": return "360px";
      default: return "360px";
    }
  };

  return (
    <section ref={ref} id="portfolio" className="py-24 md:py-32 relative overflow-hidden">
      <div className="container mx-auto px-6 relative z-10">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Featured <span className="bg-gradient-to-r from-primary to-pink-500 bg-clip-text text-transparent">Work</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            A showcase of our latest projects — crafted to perform.
          </p>
        </motion.div>

        {/* Project grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group relative rounded-2xl overflow-hidden cursor-pointer aspect-[4/3]"
              onClick={() => setActiveProject(index)}
            >
              <div className={`absolute inset-0 bg-gradient-to-br ${project.color} opacity-80`}></div>
              <div className="absolute inset-0 bg-background/80 opacity-0 group-hover:opacity-100 flex items-center justify-center p-8 transition">
                <div className="text-center">
                  <h3 className="text-2xl font-bold mb-2">{project.title}</h3>
                  <p className="text-muted-foreground">{project.category}</p>
                </div>
              </div>
              <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-background/90 to-transparent">
                <h3 className="text-xl font-semibold mb-1">{project.title}</h3>
                <p className="text-sm text-muted-foreground">{project.category}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Modal */}
        <AnimatePresence>
          {(activeProject !== null || activeThumbnail !== null) && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/80 z-[9999] p-4 overflow-y-auto flex justify-center items-start"
              onClick={() => { setActiveProject(null); setActiveThumbnail(null); }}
            >
              <motion.div
                className={`w-full flex flex-col gap-6 ${activeProject !== null ? getMaxWidth(projects[activeProject].type) : "max-w-4xl"}`}
                onClick={(e) => e.stopPropagation()}
                layout
              >
                {activeThumbnail ? (
                  // Fullscreen clicked thumbnail
                  <motion.img
                    src={activeThumbnail}
                    alt="Fullscreen"
                    className="w-full h-[80vh] object-contain rounded-xl"
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0.8, opacity: 0 }}
                    transition={{ type: "spring", stiffness: 300, damping: 25 }}
                  />
                ) : activeProject !== null && projects[activeProject].type === "thumbnail" ? (
                  // Thumbnails grid with hover
                  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
                    {projects[activeProject].images.map((img, i) => (
                      <motion.div
                        key={i}
                        className="w-full relative cursor-pointer rounded-xl overflow-hidden"
                        style={{ paddingTop: getAspectRatio("thumbnail") }}
                        onClick={() => setActiveThumbnail(img)}
                        whileHover={{ scale: 1.05, y: -5 }}
                        whileTap={{ scale: 0.95 }}
                        transition={{ type: "spring", stiffness: 300, damping: 20 }}
                        layoutId={`thumbnail-${i}`}
                      >
                        <motion.img
                          src={img}
                          alt={`Thumbnail ${i + 1}`}
                          className="absolute top-0 left-0 w-full h-full object-cover rounded-xl"
                        />
                      </motion.div>
                    ))}
                  </div>
                ) : activeProject !== null ? (
                  // Videos section
                  projects[activeProject].videos.map((video, i) => (
                    <div
                      key={i}
                      className="w-full relative"
                      style={{
                        paddingTop: getAspectRatio(projects[activeProject].type),
                        minHeight: getMinHeight(projects[activeProject].type),
                      }}
                    >
                      {video.startsWith("https://www.youtube.com") ? (
                        <iframe
                          src={video}
                          title={`Video ${i + 1}`}
                          frameBorder="0"
                          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                          allowFullScreen
                          className="absolute top-0 left-0 w-full h-full rounded-xl"
                        />
                      ) : (
                        <video
                          src={video}
                          controls
                          autoPlay
                          muted
                          playsInline
                          className="absolute top-0 left-0 w-full h-full object-cover rounded-xl"
                        />
                      )}
                    </div>
                  ))
                ) : null}

                {/* Close button */}
                <button
                  onClick={() => { setActiveProject(null); setActiveThumbnail(null); }}
                  className="mt-6 bg-white/10 hover:bg-white/20 text-white font-medium px-6 py-2 rounded-full backdrop-blur-md transition-all duration-200 self-center"
                >
                  ✕ Close
                </button>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};
