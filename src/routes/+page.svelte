<script lang="ts">
  import QuestionBox from '$lib/components/questionBox.svelte';
  import Question    from '$lib/components/question.svelte';
  import Answer      from '$lib/components/answer.svelte';

  function rate(rating: 'nützlich' | 'unzureichend') {
    console.log(rating);
  }
</script>

<main class="container">
  <QuestionBox>
    <Question slot="question" id={1}>
      Lorem ipsum dolor sit amet, consectetur adipisicing elit. Sequi vel corporis iusto culpa architecto nemo laboriosam voluptatum explicabo labore enim.
    </Question>
    <div slot="answers">
      <Answer onRate={rate}>
        Lorem ipsum dolor sit amet consectetur adipisicing elit. Ipsum reiciendis reprehenderit magni provident omnis voluptas inventore deserunt voluptate natus asperiores similique, fugit consequuntur unde, doloremque placeat in nam aut? Dicta maiores itaque, officiis dignissimos id sequi laudantium? Voluptatem, repellat aliquid!
      </Answer>
      <Answer onRate={rate}>
        Lorem ipsum dolor sit amet consectetur adipisicing elit. Ipsum reiciendis reprehenderit magni provident omnis voluptas inventore deserunt voluptate natus asperiores similique, fugit consequuntur unde, doloremque placeat in nam aut? Dicta maiores itaque, officiis dignissimos id sequi laudantium? Voluptatem, repellat aliquid!
      </Answer>
      <Answer onRate={rate}>
        Lorem ipsum dolor sit amet consectetur adipisicing elit. Ipsum reiciendis reprehenderit magni provident omnis voluptas inventore deserunt voluptate natus asperiores similique, fugit consequuntur unde, doloremque placeat in nam aut? Dicta maiores itaque, officiis dignissimos id sequi laudantium? Voluptatem, repellat aliquid!
      </Answer>
    </div>
  </QuestionBox>

  <QuestionBox>
    <Question slot="question" id={2}>
      Lorem ipsum dolor sit amet, consectetur adipisicing elit. Sequi vel corporis iusto culpa architecto nemo laboriosam voluptatum explicabo labore enim.
    </Question>
    <div slot="answers">
      <Answer onRate={rate}>
        Lorem ipsum dolor sit amet consectetur adipisicing elit. Ipsum reiciendis reprehenderit magni provident omnis voluptas inventore deserunt voluptate natus asperiores similique, fugit consequuntur unde, doloremque placeat in nam aut? Dicta maiores itaque, officiis dignissimos id sequi laudantium? Voluptatem, repellat aliquid!
      </Answer>
      <Answer onRate={rate}>
        Lorem ipsum dolor sit amet consectetur adipisicing elit. Ipsum reiciendis reprehenderit magni provident omnis voluptas inventore deserunt voluptate natus asperiores similique, fugit consequuntur unde, doloremque placeat in nam aut? Dicta maiores itaque, officiis dignissimos id sequi laudantium? Voluptatem, repellat aliquid!
      </Answer>
      <Answer onRate={rate}>
        Lorem ipsum dolor sit amet consectetur adipisicing elit. Ipsum reiciendis reprehenderit magni provident omnis voluptas inventore deserunt voluptate natus asperiores similique, fugit consequuntur unde, doloremque placeat in nam aut? Dicta maiores itaque, officiis dignissimos id sequi laudantium? Voluptatem, repellat aliquid!
      </Answer>
    </div>
  </QuestionBox>
</main>

<style>
  .container {
    max-width: min(90%, 900px);
    margin: 2rem auto;
    padding: 0 1rem;
  }
</style>
