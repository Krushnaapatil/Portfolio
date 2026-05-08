import { motion } from "motion/react";
import { useEffect } from "react";

const ProjectDetails = ({
  title,
  description,
  subDescription,
  image,
  tags,
  href,
  closeModal,
}) => {

  // Disable background page scrolling
  useEffect(() => {
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = "auto";
    };
  }, []);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center w-full h-full backdrop-blur-sm p-4">

      <motion.div
        className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto no-scrollbar border shadow-sm rounded-2xl bg-gradient-to-l from-midnight to-navy border-white/10"
        initial={{ opacity: 0, scale: 0.5 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.3 }}
      >

        {/* Close Button */}
        <button
          onClick={closeModal}
          className="absolute p-2 rounded-sm top-5 right-5 bg-midnight hover:bg-gray-500 transition"
        >
          <img
            src="assets/close.svg"
            className="w-6 h-6"
            alt="close"
          />
        </button>

        {/* Project Image */}
        <img
          src={image}
          alt={title}
          className="w-full rounded-t-2xl"
        />

        {/* Content */}
        <div className="p-5">
          
          <h5 className="mb-2 text-2xl font-bold text-white">
            {title}
          </h5>

          <p className="mb-4 font-normal text-neutral-400">
            {description}
          </p>

          {/* Sub Descriptions */}
          <div className="space-y-3">
            {subDescription.map((subDesc, index) => (
              <p
                key={index}
                className="font-normal text-neutral-400"
              >
                {subDesc}
              </p>
            ))}
          </div>

          {/* Footer */}
          <div className="flex items-center justify-between mt-6">
            
            {/* Tech Tags */}
            <div className="flex gap-3 flex-wrap">
              {tags.map((tag) => (
                <img
                  className="rounded-lg size-10 hover-animation"
                  key={tag.id}
                  src={tag.path}
                  alt={tag.name}
                />
              ))}
            </div>

            {/* Project Link */}
            {href && (
              <a
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-medium hover-animation cursor-pointer"
              >
                View Project
                <img
                  src="assets/arrow-up.svg"
                  className="size-4"
                  alt="arrow"
                />
              </a>
            )}
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default ProjectDetails;