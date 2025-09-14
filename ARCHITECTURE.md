# Document Generation Workshop Architecture

## Overview

This workshop builds a document generation system using three separate services that communicate over HTTP. Each service handles one specific task: templating, PDF rendering, or batch processing.

## System Architecture

The system consists of three main components working together to generate PDFs:

```mermaid
graph TB
    Client[Client Application<br/>04-achievements] --> |HTTP Request| Templating[Templating Service<br/>03-templating-ejs<br/>Port 3002]
    Templating --> |Generated HTML| Puppeteer[Puppeteer Service<br/>02-puppeteer-api<br/>Port 3001]
    Puppeteer --> |PDF Response| Client

    subgraph "Docker Environment"
        Templating
        Puppeteer
    end
```

## Service Breakdown

### 1. Puppeteer Service (02-puppeteer-api)
**Port**: 3001

- **Purpose**: Converts HTML to PDF
- **Technology**: Puppeteer (headless Chrome)
- **Input**: URL to HTML page
- **Output**: PDF file
- **Features**:
  - Multiple page formats (A4, A5, Letter)
  - CSS print styles
  - JavaScript execution

```mermaid
sequenceDiagram
    participant C as Client
    participant P as Puppeteer Service
    participant B as Headless Browser

    C->>P: GET /render?url={templateUrl}&format=A5
    P->>B: Launch browser instance
    P->>B: Navigate to URL
    B->>B: Execute JavaScript
    B->>B: Apply CSS styles
    P->>B: Generate PDF
    B->>P: PDF binary data
    P->>C: Return PDF response
```

### 2. Templating Service (03-templating-ejs)
**Port**: 3002

- **Purpose**: Generates HTML from templates
- **Technology**: EJS templates
- **Input**: Template name + query parameters
- **Output**: HTML with data filled in
- **Features**:
  - Data injection from URL parameters
  - Template includes
  - Conditional content

```mermaid
sequenceDiagram
    participant C as Client
    participant T as Templating Service
    participant E as EJS Engine

    C->>T: GET /template/achievement?code=abc123&id=1
    T->>E: Load template file
    T->>E: Parse query parameters
    E->>E: Process EJS template
    E->>E: Inject dynamic data
    T->>C: Return rendered HTML
```

### 3. Client Application (04-achievements)

- **Purpose**: Coordinates PDF generation for 66 achievement cards
- **Technology**: TypeScript/Node.js
- **Features**:
  - Processes files in batches
  - Calls both services in sequence
  - Saves PDFs to disk

## Data Flow Architecture

The complete document generation flow follows this pattern:

```mermaid
flowchart TD
    Input[achievements.txt<br/>66 unlock URLs] --> Extract[Extract Codes<br/>& Generate IDs]
    Extract --> Batch[Create Batches<br/>10 items each]
    Batch --> Template[Request Template<br/>Templating Service]
    Template --> Render[Convert to PDF<br/>Puppeteer Service]
    Render --> Save[Save to Filesystem<br/>rendered/*.pdf]

    subgraph "Batch Processing Loop"
        Template
        Render
        Save
    end
```

## Detailed Service Communication

```mermaid
sequenceDiagram
    participant A as Achievement Generator
    participant T as Templating Service
    participant P as Puppeteer Service
    participant F as File System

    loop For each achievement batch
        A->>T: GET /template/achievement?code={code}&id={id}
        T->>A: HTML with QR code and styling

        A->>P: GET /render?url={templateUrl}&format=A5
        P->>T: Fetch HTML from template URL
        T->>P: Return rendered HTML
        P->>P: Convert HTML to PDF
        P->>A: Return PDF binary

        A->>F: Save PDF as achievement-{id}.pdf
    end
```

## Why Separate Services?

### 1. **Single Responsibility**
- Templating service only handles HTML generation
- Puppeteer service only handles PDF conversion
- Client handles file processing

### 2. **Independent Development**
- Each service can be modified without affecting others
- Different teams can work on each service
- Services can use different technologies

### 3. **Easier Testing**
- Test each service individually
- Mock service responses during development
- Debug issues in isolation

## Configuration & Environment

```mermaid
graph LR
    subgraph "Development Environment"
        DC[docker-compose.yml] --> TS[Templating Service<br/>localhost:3002]
        DC --> PS[Puppeteer Service<br/>localhost:3001]
    end

    subgraph "Client Configuration"
        Config[Environment Variables] --> TU[Template URL<br/>http://localhost:3002]
        Config --> PU[Puppeteer URL<br/>http://localhost:3001]
    end
```

## Production Considerations

### Performance
- Reuse HTTP connections between services
- Pool browser instances instead of creating new ones
- Cache compiled templates
- Process files in small batches

### Monitoring
- Health checks for each service
- Track request times and errors
- Log service communication

### Deployment
- Run services in containers
- Use environment variables for configuration
- Set up load balancers if needed

## Workshop Learning Objectives

Participants learn:

1. **Service Design**: Breaking functionality into focused services
2. **HTTP APIs**: How services communicate using REST endpoints
3. **Service Coordination**: Making multiple services work together
4. **Error Handling**: What to do when services fail
5. **Batch Processing**: Handling large amounts of data efficiently

---

*This architecture demonstrates the document generation system built during the WhatTheStack 2025 workshop.*