package com.reposync.desktop;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import javafx.application.Platform;
import javafx.collections.FXCollections;
import javafx.collections.ObservableList;
import javafx.fxml.FXML;
import javafx.scene.control.Label;
import javafx.scene.control.TableColumn;
import javafx.scene.control.TableView;
import javafx.scene.control.cell.PropertyValueFactory;

import java.net.URI;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;
import java.util.concurrent.Executors;
import java.util.concurrent.ScheduledExecutorService;
import java.util.concurrent.TimeUnit;

public class DashboardController {

    private static final String BASE_URL = "http://localhost:8085/api";

    @FXML private TableView<SubmissionRow> submissionTable;
    @FXML private TableColumn<SubmissionRow, String> colTitle;
    @FXML private TableColumn<SubmissionRow, String> colPlatform;
    @FXML private TableColumn<SubmissionRow, String> colStatus;
    @FXML private TableColumn<SubmissionRow, String> colLanguage;
    @FXML private Label totalLabel;
    @FXML private Label statusLabel;

    private final HttpClient httpClient = HttpClient.newHttpClient();
    private final ObjectMapper mapper = new ObjectMapper();
    private final ObservableList<SubmissionRow> rows = FXCollections.observableArrayList();

    @FXML
    public void initialize() {
        colTitle.setCellValueFactory(new PropertyValueFactory<>("problemTitle"));
        colPlatform.setCellValueFactory(new PropertyValueFactory<>("platformCode"));
        colStatus.setCellValueFactory(new PropertyValueFactory<>("status"));
        colLanguage.setCellValueFactory(new PropertyValueFactory<>("language"));
        submissionTable.setItems(rows);

        ScheduledExecutorService scheduler = Executors.newSingleThreadScheduledExecutor();
        scheduler.scheduleAtFixedRate(this::refreshData, 0, 5, TimeUnit.SECONDS);
    }

    private void refreshData() {
        try {
            HttpRequest request = HttpRequest.newBuilder()
                .uri(URI.create(BASE_URL + "/submissions"))
                .GET()
                .build();
            HttpResponse<String> response = httpClient.send(request, HttpResponse.BodyHandlers.ofString());
            JsonNode array = mapper.readTree(response.body());

            Platform.runLater(() -> {
                rows.clear();
                array.forEach(node -> rows.add(new SubmissionRow(
                    node.path("problemTitle").asText(),
                    node.path("platformCode").asText(),
                    node.path("status").asText(),
                    node.path("language").asText()
                )));
                totalLabel.setText("Total: " + rows.size());
                statusLabel.setText("Backend connected");
            });
        } catch (Exception ex) {
            Platform.runLater(() -> statusLabel.setText("Backend offline: " + ex.getMessage()));
        }
    }

    public static class SubmissionRow {
        private final String problemTitle;
        private final String platformCode;
        private final String status;
        private final String language;

        public SubmissionRow(String problemTitle, String platformCode, String status, String language) {
            this.problemTitle = problemTitle;
            this.platformCode = platformCode;
            this.status = status;
            this.language = language;
        }

        public String getProblemTitle() { return problemTitle; }
        public String getPlatformCode() { return platformCode; }
        public String getStatus() { return status; }
        public String getLanguage() { return language; }
    }
}
