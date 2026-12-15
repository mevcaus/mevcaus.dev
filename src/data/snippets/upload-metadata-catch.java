} catch (Exception e) {
    // Log error but don't fail the request if just DB fails, or should i?
    // For now just log print stack trace as before for DB errors,
    // BUT if the file copy itself failed, i want to capture that in history if
    // possible (though i might not have a file record yet).
    System.err.println("Failed to save DB metadata for: " + originalFilename);
    e.printStackTrace();
}
