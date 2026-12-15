private void populateNodeMetadata(FileTreeNode node, String currentPath, File file) {
    Optional<FileMetadata> metadataOpt = fileMetadataRepository.findByPath(currentPath);
    if (metadataOpt.isPresent()) {
        FileMetadata meta = metadataOpt.get();
        node.setId(meta.getId());
        if (meta.getCreatedAt() != null) {
            node.setCreatedDate(meta.getCreatedAt().format(DATE_FORMATTER));
        }
        if (meta.getUpdatedAt() != null) {
            node.setLastModified(meta.getUpdatedAt().format(DATE_FORMATTER));
        }
        if (meta.getOwner() != null) {
            node.setOwnerName(meta.getOwner().getUsername());
        }
    } else {
        populateNodeFromFileSystem(node, file);
    }
}
