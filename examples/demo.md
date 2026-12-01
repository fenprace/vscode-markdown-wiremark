# Wiremark demo

```wireframe
Wireframe #login mobile
  Stack column gap=2
    Typography h4 "Sign in"
    TextField "Email"
    TextField "Password"
    Button "Sign in" contained to=#dashboard

Wireframe #dashboard mobile
  Stack column gap=2
    Typography h4 "Dashboard"
    Card
      Typography body1 "Welcome back"
```

The `wiremark` fence name works too:

```wiremark
Wireframe #settings mobile
  Stack column gap=2
    Typography h4 "Settings"
    TextField "Display name"
    Button "Save" contained
```

A broken block shows an inline error:

```wireframe
Wireframe
  NotAComponent
```

Other fences are untouched:

```js
const a = 1;
```
