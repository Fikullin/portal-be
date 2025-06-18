const { Project } = require('../models');

async function fixJobScope() {
  try {
    const projects = await Project.findAll();

    for (const project of projects) {
      if (!project.job_scope || project.job_scope.trim() === '') {
        // Set default job_scope if missing
        project.job_scope = 'project,task,invoice,activity,member';
        await project.save();
        console.log(`Updated project ID ${project.id} with default job_scope.`);
      }
    }

    console.log('Job scope fix completed.');
    process.exit(0);
  } catch (error) {
    console.error('Error fixing job_scope:', error);
    process.exit(1);
  }
}

fixJobScope();
