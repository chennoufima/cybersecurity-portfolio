exports.createSchemaCustomization = ({ actions }) => {
  const { createTypes } = actions;
  createTypes(`
    type MarkdownRemarkFrontmatter {
      date: Date @dateformat
      title: String
      github: String
      external: String
      ios: String
      android: String
      tech: [String]
      company: String
      showInProjects: Boolean
      slug: String
      tags: [String]
      draft: Boolean
      cover: File @fileByRelativePath
      cta: String
      location: String
      range: String
      url: String
      description: String
    }
  `);
};
