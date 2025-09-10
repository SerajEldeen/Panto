import Image from "next/image";

function Preview() {
  return (
    <section className="py-20 px-5 dark:bg-gray-900">
      {/* Upper side */}
      <div className="flex md:flex-row flex-col items-center justify-between gap-6 mb-5">
        <Image
          src="/images/preview.png"
          alt="Preview"
          width={200}
          height={200}
          className="w-full h-auto rounded-lg shadow-lg"
        />
        <div className="flex flex-col gap-4  justify-start sm:items-baseline items-center max-w-lg">
          <h3 className="text-lg text-amber-500 ">Experiences</h3>
          <h2 className="text-3xl text-black  dark:text-white">
            We Provide You The Best Experience
          </h2>
          <p className="text-gray-600 dark:text-gray-400">
            You don&apos;t have to worry about the results because all of these
            interiors are made by people who are professionals in their fields
            with an elegant and lucurious style and with premium quatlity
            materials.
          </p>
        </div>
      </div>

      {/* Lower side */}
      <div className="flex md:flex-row flex-col-reverse  items-center justify-center gap-6 pt-20">
        <div className="flex flex-col gap-4  justify-start sm:items-baseline items-center max-w-lg">
          <h3 className="text-lg text-amber-500 ">Experiences</h3>
          <h2 className="text-3xl text-black dark:text-white">
            We Provide You The Best Experience
          </h2>
          <p className="text-gray-600 dark:text-gray-400">
            You don&apos;t have to worry about the results because all of these
            interiors are made by people who are professionals in their fields
            with an elegant and lucurious style and with premium quatlity
            materials.
          </p>
        </div>
        <div className="flex gap-4">
          {/* Left column */}
          <div className="flex flex-col gap-4">
            <Image
              src="/images/group1.png"
              alt="Group1"
              width={200}
              height={200}
              className="w-full h-[200px] object-cover rounded-lg shadow-lg"
            />
            <Image
              src="/images/group2.png"
              alt="Group2"
              width={200}
              height={200}
              className="w-full h-[200px] object-cover rounded-lg shadow-lg"
            />
          </div>

          {/* Right column: middle image */}
          <div className="flex items-center justify-center">
            <Image
              src="/images/group3.png"
              alt="Group3"
              width={200}
              height={200}
              className="w-full h-[200px] object-cover rounded-lg shadow-lg"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

export default Preview;
