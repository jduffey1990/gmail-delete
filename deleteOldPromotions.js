function deleteOldPromotions(count = 0) {
  try {
    count = parseInt(count, 10) + 1;
    var batchSize = 100;
    var threads = GmailApp.search('category:promotions older_than:2y', 0, batchSize);
    
    if (threads.length === 0) {
      Logger.log('✅ COMPLETE: No more threads to delete!');
      return;
    }
    
    Logger.log('📧 Found ' + threads.length + ' threads. Deleting for batch ' + count + '...');
    GmailApp.moveThreadsToTrash(threads);
    Logger.log('✅ Successfully deleted ' + threads.length + ' threads');
    
    // If we deleted a full batch, there are probably more
    if (threads.length === batchSize) {
      
      Logger.log('🔄 Running next batch...');
      deleteOldPromotions(count); // Recursive call
    } else {
      Logger.log('✅ COMPLETE: Deleted final batch of ' + threads.length + ' threads');
    }
    
  } catch (error) {
    Logger.log('❌ ERROR: ' + error.toString());
    Logger.log('⚠️ Stopping execution due to error');
    throw error; // Re-throw to stop recursion
  }
}