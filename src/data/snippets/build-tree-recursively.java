private List<FileTreeNode> buildTreeRecursively(File directory) {
    File[] files = directory.listFiles();
    if (files == null) {
        return Collections.emptyList();
    }
    List<FileTreeNode> nodes = new ArrayList<>();
    for (File file : files) {
        FileTreeNode node = new FileTreeNode(file.getName(), file.isDirectory(), file.length());
        if (file.isDirectory()) {
            List<FileTreeNode> children = buildTreeRecursively(file);
            node.setChildren(children);
        }
        nodes.add(node);
    }
    return nodes;
}
