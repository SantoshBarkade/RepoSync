package com.reposync.config;

import org.springframework.boot.context.properties.ConfigurationProperties;

@ConfigurationProperties(prefix = "reposync")
public class ReposyncProperties {

    private Extension extension = new Extension();
    private Github github = new Github();
    private Repository repository = new Repository();
    private Sync sync = new Sync();

    public static class Extension {
        private String sharedSecret;
        public String getSharedSecret() { return sharedSecret; }
        public void setSharedSecret(String sharedSecret) { this.sharedSecret = sharedSecret; }
    }

    public static class Github {
        private String token;
        public String getToken() { return token; }
        public void setToken(String token) { this.token = token; }
    }

    public static class Repository {
        private String localPath;
        private String remoteUrl;
        private String defaultBranch = "main";
        public String getLocalPath() { return localPath; }
        public void setLocalPath(String localPath) { this.localPath = localPath; }
        public String getRemoteUrl() { return remoteUrl; }
        public void setRemoteUrl(String remoteUrl) { this.remoteUrl = remoteUrl; }
        public String getDefaultBranch() { return defaultBranch; }
        public void setDefaultBranch(String defaultBranch) { this.defaultBranch = defaultBranch; }
    }

    public static class Sync {
        private boolean autoCommit = true;
        private boolean autoPush = true;
        private int retryMaxAttempts = 5;
        private int retryBackoffSeconds = 10;
        public boolean isAutoCommit() { return autoCommit; }
        public void setAutoCommit(boolean autoCommit) { this.autoCommit = autoCommit; }
        public boolean isAutoPush() { return autoPush; }
        public void setAutoPush(boolean autoPush) { this.autoPush = autoPush; }
        public int getRetryMaxAttempts() { return retryMaxAttempts; }
        public void setRetryMaxAttempts(int retryMaxAttempts) { this.retryMaxAttempts = retryMaxAttempts; }
        public int getRetryBackoffSeconds() { return retryBackoffSeconds; }
        public void setRetryBackoffSeconds(int retryBackoffSeconds) { this.retryBackoffSeconds = retryBackoffSeconds; }
    }

    public Extension getExtension() { return extension; }
    public void setExtension(Extension extension) { this.extension = extension; }
    public Github getGithub() { return github; }
    public void setGithub(Github github) { this.github = github; }
    public Repository getRepository() { return repository; }
    public void setRepository(Repository repository) { this.repository = repository; }
    public Sync getSync() { return sync; }
    public void setSync(Sync sync) { this.sync = sync; }
}
