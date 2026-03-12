# My Secret Friend!

Primeiro projeto! um cliente deseja construir um sistema que conecte ao seu site. sua obrigação? realizar o back-end do sistema para aceitar os seus formulários do site, criar novos dados e também listar os dados necessários.

O sistema deverá fazer o sorteio do amigo secreto de uma empresa, de forma aleatória e também encaminhar por email.

## Diagrama de classes

UML é muito importante para qualquer projeto, por isso o cliente já criou um pequeno diagrama para melhor entendimento

**OBS:** neste diagrama mostra que uma pessoa deverá ter um ou mais desejos, e um desejo deve estar vínculado a 0 ou mais pessoas. (efeito bloqueante)

![img.png](img/img.png)

## Git
clonar este repositório e criar uma branch com o nome "Dev" para ter um ambiente de desenvolvimento sem que altere o código principal.
Quando tiver terminado, testado vamos subir o código para a "Main"

## O que você deve fazer?
Criar as classes dentro de model/entity como no UML com Pessoa e Desejo, com os seus atributos, métodos e construtores (além dos getters e setter, claro)

## Dependencias obrigatórias
```
    <dependency>
      <groupId>org.springframework.boot</groupId>
      <artifactId>spring-boot-starter-data-jpa</artifactId>
    </dependency>
    <dependency>
      <groupId>org.springframework.boot</groupId>
      <artifactId>spring-boot-starter-mail</artifactId>
    </dependency>
    <dependency>
      <groupId>org.springframework.boot</groupId>
      <artifactId>spring-boot-starter-webmvc</artifactId>
    </dependency>
```

## Dependencias Opcionais
```
    <dependency>
      <groupId>org.springframework.boot</groupId>
      <artifactId>spring-boot-h2console</artifactId>
    </dependency>
    <dependency>
      <groupId>com.h2database</groupId>
      <artifactId>h2</artifactId>
      <scope>runtime</scope>
    </dependency>
    <dependency>
      <groupId>org.projectlombok</groupId>
      <artifactId>lombok</artifactId>
      <optional>true</optional>
    </dependency>
```

## Banco de dados
Você poderá utilizar um banco de dados (recomendavel h2, por praticidade). Você deverá salvar as Pessoas e o que a Lista de Desejo vínculada a Pessoa.

## Services
Criar um CRUD em uma classe de service para Pessoa e Desejo.

Haverá um serviço de envio de email, mas não se preocupe em fazer, vamos fazer juntos.

## Repositories
Os repositórios deverão extender o JPARepository, e deverão salvar a entidade Pessoa e Desejo.

## Controllers
Você deverá criar controllers com as annotations
```
@RestController
@RequestMapping("/api/pessoas")
```
```
@RestController
@RequestMapping("/api/desejos")
```
```
@RestController
@RequestMapping("/api/sorteio")
```
Quando criado uma **Pessoa**, **Desejo** ou uma **lista de desejo**, terá que retornar um HTTP status 201 - created. para
informar ao front-end que a criação foi feita com sucesso.

Quando solicitado uma criação de uma **Pessoa**, ele irá solicitar um **POST** no endpoint http://localhost:8081/api/pessoas
com as informações no **corpo requisição** a ser criada, e um **POST** em http://localhost:8081/api/desejos para criar um **Desejo**.

Quando solicitado pelo front-end uma lista de pessoas que está retornando, ele irá solicitar um **GET** no endpoint 
http://localhost:8081/api/pessoas para retornar todas as pessoas e um GET em http://localhost:8081/api/desejos para retornar a lista de desejos.

Se uma pessoa acidentalmente escreveu o nome errado, poderá alterar no painel. para isso ele irá solicitar um **PUT** em 
http://localhost:8081/api/pessoas/{id} para alterar todas as informações da Pessoa, e um **PUT** em 
http://localhost:8081/api/desejos/{id} para alterar o desejo.

Também infelizmente uma pessoa desistiu do amigo secreto pois uma pessoa que ela é brigada vai participar e solicitou
que retirasse o nome dela do sorteio (intrigas...) para que isso aconteça, será realizado uma requisição em **DELETE** em
http://localhost:8081/api/pessoas/{id} para deletar a pessoa do sorteio. E então o próprio sistema deverá apagar todos os
Desejos que tiver vínculado a Pessoa automaticamente.

em http://localhost:8081/api/sorteio, ele irá solicitar um **GET** para realizar o sorteio do amigo secreto. a partir dai ele
irá realizar todos os sorteios com todas as pessoas que tiverem participando, e chamando o serviço de envio de email.

em http://localhost:8081/api/pessoas/{id} ele irá realizar a requisição com um GET consultar a pessoa por id. 
assim conseguindo víncular a Pessoa com a lista de desejos.

## Lógica
- Uma pessoa não pode ser sorteada por ela mesma. O sistema deverá garantir que uma Pessoa retire uma outra Pessoa.
- A parte de Desejo será feita uma lista, pois não se sabe se a pessoa que será sorteada irá gostar do presente, então essa
será apenas uma lista de sugestão do que ela realmente gostaria de receber.3
- No sorteio, útilizar um **for** para pegar todos os participantes e fazer o sorteio, e com um **if** verificar se a pessoa
que ela tirou não é ela mesma.
- Quando tiver testando o Sorteio, pode utilizar o print para verificar PESSOA A tirou Pessoa B, e assim por diante.
- Pode ser necessário um DTO (data transfer object) na classe Desejo, e salvando quando realmente tiver um vínculo com uma pessoa.

## Arquitetura

Apenas o Controller poderá acessar os services.

Um service poderá acessar outro service, mas vai depender da ocasião.

Apenas o Service poderá acessar o Repositório (Base de dados)

## Boa prática
- Nos Services e nos Controller, poderá utilizar uma interface, e implementa-los no nas classes para fazer os métodos de CRUD.

