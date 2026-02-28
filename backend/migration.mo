import List "mo:core/List";
import Map "mo:core/Map";
import Nat "mo:core/Nat";
import Principal "mo:core/Principal";

module {
  type Progress = {
    streakDays : Nat;
    lastReset : Int;
    totalDays : Nat;
  };
  type Quote = {
    author : Text;
    quoteText : Text;
  };
  type Mantra = {
    name : Text;
    sanskrit : Text;
    transliteration : Text;
    meaning : Text;
    benefits : Text;
    category : Text;
  };
  type RelapseResponse = {
    reason : Text;
    motivationalMessage : Text;
  };
  type UrgeCopingStrategy = {
    trigger : Text;
    strategy : Text;
  };
  type Story = {
    title : Text;
    source : Text;
    content : Text;
    themes : [Text];
    lesson : Text;
  };
  type Actor = {
    progressMap : Map.Map<Principal, Progress>;
    mantras : [Mantra];
    quotes : [Quote];
    storyList : List.List<Story>;
    relapseResponses : [RelapseResponse];
    urgeCopingStrategies : [UrgeCopingStrategy];
  };
  public func run(old : Actor) : Actor {
    old;
  };
};
