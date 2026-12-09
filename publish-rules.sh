#!/bin/bash
# Publishes firestore.rules from this repository to the family-sundays Firebase project.
# Run in Google Cloud Shell:  curl -fsSL https://raw.githubusercontent.com/stijn-woestijn/family-sundays/main/publish-rules.sh | bash
set -e
P=family-sundays
T=$(gcloud auth print-access-token)
RULES=$(curl -fsSL https://raw.githubusercontent.com/stijn-woestijn/family-sundays/main/firestore.rules)
BODY=$(python3 -c 'import json,sys;print(json.dumps({"source":{"files":[{"name":"firestore.rules","content":sys.argv[1]}]}}))' "$RULES")
API=https://firebaserules.googleapis.com/v1/projects/$P
H=(-H "Authorization: Bearer $T" -H "Content-Type: application/json" -H "x-goog-user-project: $P")
NAME=$(curl -sS -X POST "${H[@]}" -d "$BODY" "$API/rulesets" | python3 -c 'import json,sys;d=json.load(sys.stdin);print(d.get("name") or sys.exit("Ruleset failed: "+json.dumps(d)))')
echo "Created $NAME"
OUT=$(curl -sS -X PATCH "${H[@]}" -d "{\"release\":{\"name\":\"projects/$P/releases/cloud.firestore\",\"rulesetName\":\"$NAME\"}}" "$API/releases/cloud.firestore")
if echo "$OUT" | grep -q '"error"'; then
  OUT=$(curl -sS -X POST "${H[@]}" -d "{\"name\":\"projects/$P/releases/cloud.firestore\",\"rulesetName\":\"$NAME\"}" "$API/releases")
fi
if echo "$OUT" | grep -q '"error"'; then echo "Release failed: $OUT"; exit 1; fi
echo "FAMILY SUNDAYS RULES PUBLISHED"
