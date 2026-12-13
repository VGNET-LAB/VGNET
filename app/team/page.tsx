"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import {
  alumni,
  currentBsms,
  phdStudents,
  principalInvestigator,
  type Member,
} from "@/lib/team";

const fadeUpVariant = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8 } },
};

function initials(name: string) {
  return name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0])
    .join("")
    .toUpperCase();
}

function MemberCard({ member }: { member: Member }) {
  return (
    <div className="team-card bg-white dark:bg-zinc-950 rounded-xl p-6 shadow-sm border border-neutral-200 dark:border-zinc-800 text-center space-y-4">
      <div className="w-28 h-28 mx-auto rounded-full overflow-hidden bg-neutral-100 dark:bg-zinc-800 relative">
        {member.photo ? (
          <Image src={member.photo} alt={member.name} fill className="object-cover" sizes="112px" />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-sm font-semibold text-neutral-500">
            {initials(member.name)}
          </div>
        )}
      </div>
      <div>
        <h4 className="font-semibold font-satoshi text-black dark:text-white">{member.name}</h4>
        <p className="text-sm text-neutral-500 dark:text-neutral-400">{member.role}</p>
        {member.topic && (
          <p className="mt-2 text-xs text-neutral-500 dark:text-neutral-400 leading-relaxed">{member.topic}</p>
        )}
      </div>
    </div>
  );
}

export default function Team() {
  return (
    <div className="flex flex-col min-h-screen pb-24 bg-white dark:bg-zinc-950">
      <section className="relative h-[36vh] flex items-center justify-center overflow-hidden bg-neutral-50 dark:bg-zinc-900">
        <div className="relative z-10 text-center px-4 max-w-5xl mx-auto">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-4xl md:text-6xl font-bold font-display text-black dark:text-white"
          >
            Meet Our Team
          </motion.h1>
        </div>
      </section>

      <section className="py-24 bg-white dark:bg-zinc-950">
        <div className="max-w-7xl mx-auto px-4">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={fadeUpVariant}
            className="flex flex-col md:flex-row gap-12 items-start"
          >
            <div className="w-64 h-64 shrink-0 bg-neutral-100 dark:bg-zinc-800 rounded-2xl overflow-hidden relative">
              {principalInvestigator.photo ? (
                <Image
                  src={principalInvestigator.photo}
                  alt={principalInvestigator.name}
                  fill
                  className="object-cover"
                  sizes="256px"
                />
              ) : null}
            </div>

            <div className="flex-1 space-y-6">
              <div>
                <h3 className="text-neutral-500 font-semibold tracking-wider uppercase mb-2">Principal Investigator</h3>
                <h2 className="text-3xl md:text-4xl font-display font-bold text-black dark:text-white">
                  {principalInvestigator.name}
                </h2>
              </div>
              <p className="text-lg text-neutral-600 dark:text-neutral-300 font-satoshi leading-relaxed">
                Mainak Adhikari has completed Bachelor of Technology (B. Tech) and Master of Technology (M. Tech.) in Computer Science and Engineering from West Bengal University and Technology and the University of Kalyani, West Bengal, respectively. He has completed a Doctor of Philosophy (Ph.D.) from the Indian Institute of Technology Dhanbad, India. He has completed a Postdoctoral Research Fellowship from Mobile & Cloud Lab, Institute of Computer Science, University of Tartu, Tartu, Estonia in collaboration with Imperial College London from June 2019 to June 2021.
              </p>
              <p className="text-lg text-neutral-600 dark:text-neutral-300 font-satoshi leading-relaxed">
                Previously, he worked as Assistant Professor in the Department of Computer Science at Indian Institute of Information Technology Lucknow from July 2021 to 2nd February 2024. Currently, he is working as an Assistant Professor in Grade I in the School of Data Science, Indian Institute of Science Education and Research Thiruvananthapuram. He is a Senior Member of the IEEE and INAE and a member of ACM and the International Society for Research and Development. His area of research includes Internet-of-Things, Distributed Computing (Serverless Computing, Fog Computing, Cloud Computing), and Data Analysis with AI approaches.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="py-24 bg-neutral-50 dark:bg-zinc-900">
        <div className="max-w-7xl mx-auto px-4 space-y-24">
          {[
            { title: "Pursuing PhD Students", members: phdStudents },
            { title: "Current BS-MS / Project Students", members: currentBsms },
            { title: "Alumni (PhD / JRF / BS-MS Students)", members: alumni },
          ].map((group) => (
            <motion.div
              key={group.title}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeUpVariant}
            >
              <h2 className="text-2xl md:text-3xl font-display font-bold text-black dark:text-white mb-8 border-b border-neutral-200 dark:border-zinc-800 pb-4">
                {group.title}
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                {group.members.map((member) => (
                  <MemberCard key={member.name} member={member} />
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
}
