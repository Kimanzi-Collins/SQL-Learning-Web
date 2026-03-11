import { motion } from 'framer-motion';
import type { SQLCategory } from '../data/sqlCommands';
import CommandCard from './CommandCard';

interface CategorySectionProps {
  category: SQLCategory;
}

export default function CategorySection({ category }: CategorySectionProps) {
  return (
    <motion.section
      id={category.id}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="scroll-mt-24"
    >
      {/* Category Header */}
      <div className="mb-8">
        <div className="flex items-center gap-4 mb-3">
          <div
            className={`text-4xl w-16 h-16 rounded-2xl flex items-center justify-center bg-gradient-to-br ${category.gradient} shadow-lg`}
          >
            {category.icon}
          </div>
          <div>
            <div className="flex items-center gap-3">
              <h2 className="text-3xl font-extrabold text-white">{category.name}</h2>
              <span
                className="px-3 py-1 rounded-full text-xs font-semibold"
                style={{ backgroundColor: `${category.color}20`, color: category.color }}
              >
                {category.commands.length} commands
              </span>
            </div>
            <p className="text-lg text-gray-400 font-medium">{category.fullName}</p>
          </div>
        </div>
        <p className="text-gray-400 text-sm leading-relaxed max-w-3xl ml-20">
          {category.description}
        </p>
      </div>

      {/* Commands */}
      <div className="space-y-4 ml-0 md:ml-4">
        {category.commands.map((cmd, idx) => (
          <CommandCard
            key={idx}
            command={cmd}
            accentColor={category.color}
            index={idx}
          />
        ))}
      </div>
    </motion.section>
  );
}
