private void populateNodeFromFileSystem(FileTreeNode node, File file) {
    try {
        BasicFileAttributes attrs = Files.readAttributes(file.toPath(), BasicFileAttributes.class);
        LocalDateTime created = LocalDateTime.ofInstant(
                attrs.creationTime().toInstant(),
                ZoneId.systemDefault());
        LocalDateTime modified = LocalDateTime.ofInstant(
                attrs.lastModifiedTime().toInstant(),
                ZoneId.systemDefault());
        node.setCreatedDate(created.format(DATE_FORMATTER));
        node.setLastModified(modified.format(DATE_FORMATTER));
        node.setOwnerName(FALLBACK_OWNER);
    } catch (IOException e) {
        node.setCreatedDate("Unknown");
        node.setOwnerName(FALLBACK_OWNER);
    }
}
