import DateLine from "./DateLine";
import DetailsWindow from "./DetailsWindow";

const CourseList = ({ courses, className = "" }) => (
  <ul className={className}>
    {courses.map((course) => (
      <li key={course} className="break-inside-avoid border-t border-gray-800 py-2 text-[0.9375rem] leading-snug">
        {course}
      </li>
    ))}
  </ul>
);

const EducationModal = ({ isOpen, onRequestClose, data }) => {
  if (!data) return null;

  return (
    <DetailsWindow
      isOpen={isOpen}
      onRequestClose={onRequestClose}
      label={`${data.degree}, ${data.university}`}
      barText={`~/education/${data.path}`}
      isWide
    >
      <div className="md:grid md:grid-cols-[300px_minmax(0,1fr)]">
        <div className="border-b border-gray-800 bg-[#14161f] px-4 py-6 md:border-b-0 md:border-r md:px-6">
          <img src={data.logo} alt="" className="mb-5 h-24 w-full rounded-md bg-white object-contain p-3" />
          <DateLine dates={data.dates} />
          <h2 className="mt-1 text-xl font-bold leading-snug text-white">{data.degree}</h2>
          <p className="mt-2 text-gray-200">{data.university}</p>
          <p className="mt-1 text-sm text-gray-400">{data.program}</p>
          {data.facts?.map(({ value, label }) => (
            <p key={label} className="mt-4 border-t border-gray-800 pt-3 text-sm text-gray-400">
              <span className="block text-2xl font-bold leading-tight text-white">{value}</span>
              {label}
            </p>
          ))}
        </div>

        <div className="space-y-8 px-4 py-6 md:px-7">
          <section>
            <h3 className="mb-3 text-lg font-semibold text-white">{data.coursesTitle}</h3>
            {data.courseGroups ? (
              <div className={`grid gap-x-8 gap-y-6 sm:grid-cols-2 md:grid-cols-1 lg:grid-cols-2 ${data.courseGroups.length > 2 ? "[&>:first-child]:row-span-2" : ""}`}>
                {data.courseGroups.map((group) => (
                  <div key={group.title}>
                    <h4 className="mb-1.5 text-sm font-medium text-gray-400">{group.title}</h4>
                    <CourseList courses={group.courses} />
                  </div>
                ))}
              </div>
            ) : (
              <CourseList courses={data.courses} className="gap-x-8 sm:columns-2" />
            )}
          </section>

          {data.awards && (
            <section>
              <h3 className="mb-3 text-lg font-semibold text-white">Awards & scholarships</h3>
              <ul>
                {data.awards.map((award) => (
                  <li key={award.name} className="border-t border-gray-800 py-2 text-[0.9375rem] leading-snug text-amber-100">
                    {award.name}
                    <span className="mt-0.5 block text-sm text-amber-200/70">{award.years}</span>
                  </li>
                ))}
              </ul>
            </section>
          )}
        </div>
      </div>
    </DetailsWindow>
  );
};

export default EducationModal;
