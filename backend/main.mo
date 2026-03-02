import Time "mo:core/Time";
import List "mo:core/List";
import Int "mo:core/Int";
import Text "mo:core/Text";
import Blob "mo:core/Blob";

actor {
  type DetectionRecord = {
    timestamp : Time.Time;
    disease : Text;
    confidence : Float;
  };

  let detectionHistory = List.empty<DetectionRecord>();

  public shared ({ caller }) func detectDisease(imageData : Blob) : async DetectionRecord {
    let currentTime = Time.now();
    let detection = {
      timestamp = currentTime;
      disease = "Healthy";
      confidence = 0.95; // Placeholder confidence
    };
    detectionHistory.add(detection);

    while (detectionHistory.size() > 20) {
      switch (detectionHistory.removeLast()) {
        case (null) { () };
        case (_) { () };
      };
    };

    detection;
  };

  public query ({ caller }) func getDetectionHistory() : async [DetectionRecord] {
    detectionHistory.toArray();
  };

  public shared ({ caller }) func clearHistory() : async () {
    detectionHistory.clear();
  };
};
