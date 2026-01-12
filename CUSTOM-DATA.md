# Custom Data for Quick Fill

Quick Fill now supports domain-specific custom data, allowing SaaS products to provide their own synthetic test data for demos and testing.

## How It Works

Quick Fill uses a three-tier fallback system:

1. **Custom Field Mappings** (highest priority) - Domain-specific field data
2. **Custom Personas** - Coordinated test user data
3. **Realistic Random Data** (default) - Generated from curated lists

## For Extension Users

### Using Custom Data

When you visit a site that provides custom data, Quick Fill will automatically detect and use it. You'll see "(using custom data)" in the notification message when forms are filled.

### Default Behavior

Without custom data, Quick Fill generates realistic test data using:
- Real US names, addresses, cities, states
- Coordinated data (e.g., email matches first/last name)
- Production-ready formats for phone numbers, dates, etc.
- A consistent "persona" per form fill

## For SaaS Application Developers

### Providing Custom Data

To provide custom data for your application, host a JSON file at:

```
https://yourdomain.com/.well-known/quick-fill-data.json
```

This allows Quick Fill users to automatically get domain-appropriate test data when testing or demoing your application.

### Data File Schema

See `example-custom-data.json` for a complete example with documentation.

#### Basic Structure

```json
{
  "version": "1.0",
  "config": { /* optional configuration */ },
  "personas": [ /* array of test user objects */ ],
  "fieldMappings": { /* field-specific value arrays */ }
}
```

#### Configuration (Optional)

The `config` object allows you to customize Quick Fill's behavior:

```json
{
  "config": {
    "skipCheckboxes": true,    // Don't automatically check checkboxes
    "defaultYear": "2026"       // Use specific year for year fields
  }
}
```

**Available options:**
- `skipCheckboxes` (boolean, default: false) - When true, checkboxes won't be automatically checked
- `defaultYear` (string, default: null) - Override year fields with a specific value (e.g., "2026")

#### Personas

Personas provide coordinated test user data. Quick Fill randomly selects one persona when filling a form.

**Standard fields** (all optional):
- `firstName`, `lastName`, `name`
- `email`, `phone`
- `address`, `city`, `state`, `zip`, `country`
- `company`, `website`
- `username`, `password`

**Custom fields** (via `custom` object):
```json
{
  "firstName": "Sarah",
  "lastName": "Chen",
  "email": "sarah.chen@acmecorp.com",
  "custom": {
    "customerId": "CUST-2024-001",
    "employeeId": "EMP-1001",
    "productSKU": "PRD-WIDGET-42"
  }
}
```

#### Field Mappings

Field mappings provide arrays of values for specific field types. Quick Fill uses partial name matching (case-insensitive) to find appropriate mappings.

```json
{
  "fieldMappings": {
    "customer_id": ["CUST-001", "CUST-002", "CUST-003"],
    "product_sku": ["PRD-WIDGET", "PRD-GADGET"],
    "order_id": ["ORD-10001", "ORD-10002"]
  }
}
```

### Matching Logic

Quick Fill matches fields using:
1. **Exact matching**: Field name/id contains mapping key
2. **Partial matching**: Case-insensitive substring search
3. **Persona matching**: Standard field names (email, firstName, etc.)
4. **Custom persona matching**: Substring search in persona.custom fields

### Example Use Cases

#### E-commerce Platform
Provide realistic product SKUs, order IDs, customer IDs that match your validation rules.

#### CRM Application
Provide account numbers, contact IDs, opportunity codes specific to your system.

#### Project Management Tool
Provide project codes, task IDs, team names that represent your data model.

#### HR System
Provide employee IDs, department names, role titles that match your organization structure.

### Best Practices

1. **Include 3-5 personas** - Provides variety without overwhelming
2. **Match your validation rules** - Ensure data formats match your actual validators
3. **Use realistic values** - Makes demos and testing more convincing
4. **Cover common fields** - Map the most frequently used custom field types
5. **Document formats** - Add comments explaining ID formats in your internal docs

### Security Considerations

- Only use **synthetic test data** - never real user information
- The file is **publicly accessible** - don't include sensitive patterns
- Consider rate limiting the endpoint if needed
- Data is only used client-side in the browser

### Testing Your Custom Data

1. Create your `.well-known/quick-fill-data.json` file
2. Host it on your domain
3. Open your application in Chrome
4. Click the Quick Fill extension icon
5. Check the browser console for "Quick Fill: Using custom data for [domain]"
6. Verify fields are filled with your custom data

### Validation

The extension validates:
- JSON is properly formatted
- Version field exists
- Personas is an array (if present)
- FieldMappings values are arrays (if present)

Invalid data will log warnings to the console and fall back to default realistic data.

## Examples

See `example-custom-data.json` for a complete working example with:
- 3 coordinated personas with standard and custom fields
- Field mappings for customer IDs, product SKUs, employee IDs, etc.
- Inline documentation

## Benefits

### For Users
- Less time manually entering test data
- More realistic looking demos
- Consistent data across testing sessions

### For SaaS Providers
- Better demo experience for prospects
- Easier for customers to test features
- Shows attention to detail and user experience
- Differentiator from competitors

### For Development Teams
- Faster QA cycles
- Standardized test data
- Easier to reproduce issues
- Better integration testing

## Troubleshooting

### Extension not using custom data

1. Check the file is at `/.well-known/quick-fill-data.json`
2. Verify JSON is valid (use JSONLint.com)
3. Check browser console for Quick Fill messages
4. Ensure CORS headers allow the request (should be same-origin)
5. Clear cache and try again

### Data not matching fields correctly

1. Check field name/id matches mapping keys
2. Try more specific or more generic mapping keys
3. Add console.log to see what field attributes Quick Fill detects
4. Verify partial matching is working as expected

### Custom persona fields not working

1. Ensure fields are in the `custom` object
2. Check field names for typos
3. Verify partial matching includes your field name pattern
4. Fall back to field mappings for more control

## Future Enhancements

Potential features being considered:
- Multiple persona sets (e.g., "demo-basic", "demo-enterprise")
- Bundled data files for common local development domains
- Import/export of custom data in extension settings
- Template library for common SaaS patterns
- Validation rule awareness

## Feedback

Found an issue or have a suggestion? Open an issue at:
https://github.com/anthropics/claude-code/issues
