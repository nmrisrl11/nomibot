# Infrastructure · Batch 06

The `@nomibot/infrastructure` package includes 40 companions. Use the lowercase name as the named export. See the [integration guide](npm.md#optional-expansions) for setup. The signature sheets show frame 12.

## Databases

![Signature previews for databases](assets/collections/databases.png)

| Companion | Inspiration      | Design                                        | Personality   | Signature                                                                   |
| --------- | ---------------- | --------------------------------------------- | ------------- | --------------------------------------------------------------------------- |
| Tusk      | PostgreSQL       | Blue elephant ears and stacked pages          | Reliable      | **Snapshot read**. Lifts one snapshot with its trunk as a new page arrives. |
| Porpo     | MySQL            | Blue dorsal fin and two table grids           | Sociable      | **Table join**. Pairs rows sharing a gold key.                              |
| Feath     | SQLite           | Slender quill over a folded document          | Lightfooted   | **Single file**. Writes tiny rows into one file.                            |
| Pipita    | MongoDB          | Green leaf with curled braces                 | Adaptable     | **Document nesting**. Opens braces to reveal a smaller document.            |
| Reddo     | Redis            | Three scarconst memory slabs                  | Energetic     | **Key expiry**. Counts down a key and pops it out of the stack.             |
| Cassy     | Apache Cassandra | Turquoise eye encircled by small nodes        | Vigilant      | **Replica ring**. Passes a write around the ring to replicas.               |
| Graphy    | Neo4j            | Blue and green linked circles                 | Connected     | **Path finder**. Illuminates a path through four neighbors.                 |
| Quacky    | DuckDB           | Gold bill beside striped columns              | Playful       | **Column feast**. Picks one column out of a data block.                     |
| House     | ClickHouse       | Gold bars with a red leading edge             | Swift         | **Column stripes**. Scans matching stripes across a column.                 |
| Mara      | MariaDB          | Navy seal whiskers and an amber lock          | Gracious      | **Row lock**. Secures a single row while another moves.                     |
| Titan     | TiDB             | Coral partition blocks with a central divider | Collaborative | **Region split**. Splits a growing region between two sides.                |
| Roach     | CockroachDB      | Twin antennae and three green segments        | Resilient     | **Range repair**. Copies a healthy segment into a missing slot.             |
| Cushy     | Apache CouchDB   | Red sofa arms and paired documents            | Relaxed       | **Offline sync**. Reconciles two edits above the cushions.                  |
| Pebby     | RocksDB          | Stone shelves with sorted tiles               | Industrious   | **Level merge**. Merges two small sorted runs into a lower row.             |
| Influx    | InfluxDB         | Aqua time dial and a dotted series            | Punctual      | **Time window**. Slides a sampling window across a timeline.                |
| Milo      | Milvus           | Mint diamond over a field of points           | Analytical    | **Nearest match**. Finds the closest point to a query.                      |
| Dyna      | Amazon DynamoDB  | Blue segmented drum and three bins            | Scalable      | **Partition route**. Routes keys into separate partitions.                  |
| Firey     | Cloud Firestore  | Amber page folds and a tiny receiver          | Responsive    | **Live document**. A document edit ripples to a listener.                   |
| Hazy      | HBase            | Two color-coded column families               | Thorough      | **Family scan**. Scans one family and skips the other.                      |
| Val       | Valkey           | Teal key teeth with two caches                | Efficient     | **Atomic swap**. Exchanges two values in a single beat.                     |

<details>
<summary>Behavior and interaction preferences</summary>

Auto mode favors these three actions. Trust, recent activity and repeated taps can change the response.

| Companion | Favorite actions     | Greeting | Tap     |
| --------- | -------------------- | -------- | ------- |
| Tusk      | inspect, type, walk  | wave     | wave    |
| Porpo     | wave, catch, love    | send     | love    |
| Feath     | type, inspect, sit   | hide     | shy     |
| Pipita    | stretch, peek, type  | hide     | wink    |
| Reddo     | hop, type, catch     | wave     | excited |
| Cassy     | look, inspect, wave  | hide     | wink    |
| Graphy    | walk, catch, inspect | wave     | wave    |
| Quacky    | dance, hop, coffee   | send     | dance   |
| House     | type, hop, shake     | wave     | excited |
| Mara      | nod, love, peek      | send     | love    |
| Titan     | catch, wave, dance   | wave     | wave    |
| Roach     | shake, walk, proud   | wave     | excited |
| Cushy     | nap, sit, love       | send     | love    |
| Pebby     | type, nod, proud     | wave     | wave    |
| Influx    | look, type, nod      | hide     | wink    |
| Milo      | inspect, look, peek  | hide     | shy     |
| Dyna      | walk, type, hop      | wave     | excited |
| Firey     | wave, nod, type      | wave     | wave    |
| Hazy      | inspect, type, look  | hide     | shy     |
| Val       | type, catch, wink    | hide     | wink    |

</details>

## Observability

![Signature previews for observability](assets/collections/observability.png)

| Companion | Inspiration              | Design                                          | Personality   | Signature                                                                    |
| --------- | ------------------------ | ----------------------------------------------- | ------------- | ---------------------------------------------------------------------------- |
| Prom      | Prometheus               | Coral flame above three instrument ports        | Diligent      | **Metric scrape**. Collects three samples into a short series.               |
| Graff     | Grafana                  | Orange spiral and paired dashboard tiles        | Insightful    | **Panel sweep**. A shared cursor reveals two readings.                       |
| Otel      | OpenTelemetry            | Gold collector funnel with three colored inputs | Helpful       | **Signal export**. Bundles traces, metrics and logs into an outgoing stream. |
| Jaeg      | Jaeger                   | Blue track with nested timing bars              | Investigative | **Span chase**. Follows a request through three child spans.                 |
| Lok       | Grafana Loki             | Stacked log ribbons and a yellow tab            | Orderly       | **Label filter**. Keeps rows matching the selected label.                    |
| Tempo     | Grafana Tempo            | Purple trace key and a compact block            | Patient       | **Trace lookup**. Pulls a linked sequence out of a block.                    |
| Zip       | Zipkin                   | Two-tone timing ruler and paired brackets       | Inquisitive   | **Latency split**. Separates service time from a waiting gap.                |
| Dogo      | Datadog                  | Purple hound ears and a dotted limit line       | Faithful      | **Threshold bark**. Ears spring up when the metric crosses its limit.        |
| Hny       | Honeycomb observability  | Cluster of amber hexagonal cells                | Perceptive    | **Outlier hunt**. Magnifies a single unusual event.                          |
| Elastic   | Elastic APM              | Interlocking color bands and branching services | Flexible      | **Dependency map**. Reveals one slow branch in a service map.                |
| Splo      | Splunk                   | Green prompt beside a scrolling event list      | Direct        | **Event search**. Sweeps through events and marks a matching line.           |
| Relic     | New Relic                | Faceted green frame with four gauges            | Attentive     | **Golden signals**. Four readings fill at different rates.                   |
| Pyro      | Grafana Pyroscope        | Stepped orange flame graph                      | Intense       | **Hot stack**. Expands the busiest call stack.                               |
| Thano     | Thanos metrics           | Vioconst data blocks above a distant horizon    | Farseeing     | **Long view**. Compresses old samples into larger intervals.                 |
| Zab       | Zabbix                   | Red switch with a stepped signal                | Protective    | **Trigger reset**. Trips a warning and clears it on recovery.                |
| Nag       | Nagios                   | Round check lamps and a black status rail       | Persistent    | **Check retry**. Retries a failed check until the lamp turns green.          |
| Uply      | Uptime Kuma              | Mint bear ears and a heartbeat strip            | Reassuring    | **Heartbeat check**. A pulse travels across the status strip.                |
| Aler      | Alertmanager             | Red clappers and an amber notification tray     | Calm          | **Alert grouping**. Folds matching alerts into a single notification.        |
| Sloane    | Service level objectives | Blue target arc and a row of tokens             | Prudent       | **Budget burn**. Consumes two error tokens as a gauge dips.                  |
| Canary    | Synthetic monitoring     | Yellow bird and three checkpoint flags          | Proactive     | **Probe flight**. Flies a test route and lights each flag.                   |

<details>
<summary>Behavior and interaction preferences</summary>

Auto mode favors these three actions. Trust, recent activity and repeated taps can change the response.

| Companion | Favorite actions     | Greeting | Tap     |
| --------- | -------------------- | -------- | ------- |
| Prom      | inspect, walk, type  | wave     | wave    |
| Graff     | look, type, inspect  | hide     | wink    |
| Otel      | wave, inspect, catch | send     | love    |
| Jaeg      | inspect, type, nod   | hide     | shy     |
| Lok       | type, look, wink     | hide     | wink    |
| Tempo     | sit, inspect, type   | hide     | shy     |
| Zip       | nod, inspect, walk   | wave     | wave    |
| Dogo      | hop, look, shake     | wave     | excited |
| Hny       | peek, inspect, wink  | hide     | wink    |
| Elastic   | debug, type, hop     | wave     | excited |
| Splo      | type, inspect, wink  | hide     | wink    |
| Relic     | look, dance, wave    | wave     | wave    |
| Pyro      | debug, shake, proud  | wave     | excited |
| Thano     | stretch, look, sit   | send     | love    |
| Zab       | nod, debug, shake    | wave     | excited |
| Nag       | inspect, nod, wave   | wave     | wave    |
| Uply      | love, wave, nod      | send     | love    |
| Aler      | inspect, catch, sit  | hide     | shy     |
| Sloane    | inspect, look, sit   | hide     | shy     |
| Canary    | walk, hop, wave      | wave     | wave    |

</details>
